import bcrypt from "bcrypt";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import Session from "../models/Session.js";

const ACCESS_TOKEN_TTL = '15m';
const REFRESH_TOKEN_TTL = 14 * 24 * 60 * 60 * 1000; // 14 days in milliseconds

export const signUp = async (req, res) => {
   try {
        const { username, password, email, fullname } = req.body;

        if (!username || !password || !email || !fullname) {
            return res.status(400).json({ message: 'Vui lòng điền đầy đủ thông tin' });
        }

        const duplicate = await User.findOne({ username});
        if (duplicate) {
            return res.status(409).json({ message: 'Tên người dùng đã tồn tại' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            username,
            hashedPassword,
            email,
            fullname
        });

        return res.sendStatus(204);
   } catch (error) {
        console.error('Lỗi đăng ký người dùng:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống ' });
   }
};

export const signIn = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: 'Vui lòng điền đầy đủ thông tin' });
        };

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ message: 'Tên người dùng hoặc mật khẩu không đúng' });
        };

        const isPasswordValid = await bcrypt.compare(password, user.hashedPassword);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Tên người dùng hoặc mật khẩu không đúng' });
        };

        const accessToken = jwt.sign(
            { userId: user._id },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: ACCESS_TOKEN_TTL }
        );

        const refreshToken = crypto.randomBytes(64).toString('hex');
        await Session.create({
            userId: user._id,
            refreshToken,
            expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL)
        });

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: REFRESH_TOKEN_TTL
        });

        return res.status(200).json({ message: `${user.fullname} đã đăng nhập thành công`, accessToken });
    } catch (error) {
        console.error('Lỗi đăng nhập người dùng:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const signOut = async (req, res) => {
    try {
        const token = req.cookies?.refreshToken;

        if (token) {
            await Session.deleteOne({ refreshToken: token });
            res.clearCookie('refreshToken');
        }
        return res.sendStatus(204);
    } catch (error) {
        console.error('Lỗi đăng xuất người dùng:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }           
};

export const refreshToken = async (req, res) => {
    try {
        const token = req.cookies?.refreshToken;
        if (!token) {
            return res.status(401).json({ message: 'Token không tồn tại' });
        }

        const session = await Session.findOne({ refreshToken: token });
        if (!session || session.expiresAt < new Date()) {
            return res.status(403).json({ message: 'Token không hợp lệ hoặc đã hết hạn' });
        }

        const accessToken = jwt.sign(
            { userId: session.userId },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: ACCESS_TOKEN_TTL }
        );
        return res.status(200).json({ accessToken });
    } catch (error) {
        console.error('Lỗi làm mới token:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
}


