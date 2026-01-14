import User from "../models/User.js";
import Follower from "../models/Follower.js";
import FollowRequest from "../models/FollowRequest.js";
import Post from "../models/Post.js";
import mongoose from "mongoose";
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryUtil.js';

export const authMe = async (req, res) => {
    try {
        const user = req.user;
        return res.status(200).json(user);
    } catch (error) {
        console.error('Lỗi lấy thông tin người dùng:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const updateMe = async (req, res) => {
    try {
        const userId = req.user._id;
        
        const { fullname, bio, phone, location } = req.body;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'Người dùng không tồn tại' });
        }

        const avatarFile = req.file || (req.files && req.files.find(f => f.fieldname === 'avatar'));
        
        if (avatarFile) {
            try {
                if (user.avatarId) {
                    await deleteFromCloudinary(user.avatarId);
                }

                const uploadResult = await uploadToCloudinary(
                    avatarFile.buffer,
                    userId.toString(),
                    'avatars'
                );
                user.avatarUrl = uploadResult.imageUrl;
                user.avatarId = uploadResult.imageId;
            } catch (uploadError) {
                console.error('Lỗi upload avatar:', uploadError);
                return res.status(500).json({ message: 'Lỗi upload ảnh' });
            }
        }
        if (fullname !== undefined && fullname.trim() !== '') {
            user.fullname = fullname.trim();
        }
        if (bio !== undefined) {
            user.bio = bio;
        }
        if (phone !== undefined) {
            user.phone = phone;
        }
        if (location !== undefined) {
            user.location = location
        }
        await user.save();
        const updatedUser = user.toObject();
        delete updatedUser.hashedPassword;

        return res.status(200).json(updatedUser);
    } catch (error) {
        console.error('Lỗi cập nhật thông tin người dùng:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const getUserById = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId).select('-hashedPassword');
        if (!user) {
            return res.status(404).json({ message: 'Người dùng không tồn tại' });
        }
        return res.status(200).json(user);
    } catch (error) {
        console.error('Lỗi lấy thông tin người dùng theo ID:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const searchUsers = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) {
            return res.status(400).json({ message: 'Query parameter q is required' });
        }
        const users = await User.find({
            $or: [
                { username: { $regex: q, $options: 'i' } },
                { fullname: { $regex: q, $options: 'i' } }
            ]
        }).select('_id username fullname avatarUrl').limit(10);
        return res.status(200).json({ users });
    } catch (error) {
        console.error('Lỗi tìm kiếm người dùng:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const getSuggestedUsers = async (req, res) => {
    try {
        const userId = req.user._id;
        const limit = parseInt(req.query.limit) || 10;
        
        const [followings, sentRequests] = await Promise.all([
            Follower.find({ followerId: userId }).select('followingId'),
            FollowRequest.find({ from: userId }).select('to')
        ]);

        const excludeIds = [
            userId,
            ...followings.map(f => f.followingId),
            ...sentRequests.map(r => r.to)
        ];

        // Get mutual connections
        const mutualConnections = await Follower.aggregate([
            { $match: { followerId: { $in: followings.map(f => f.followingId) } } },
            { $group: { _id: '$followingId', count: { $sum: 1 } } },
            { $match: { _id: { $nin: excludeIds } } },
            { $sort: { count: -1 } },
            { $limit: limit }
        ]);

        const mutualIds = mutualConnections.map(m => m._id);
        
        // Get users from same location
        let sameLocationIds = [];
        if (req.user.location) {
            const sameLocationUsers = await User.find({
                _id: { $nin: excludeIds },
                location: req.user.location
            }).select('_id').limit(limit);
            sameLocationIds = sameLocationUsers.map(u => u._id);
        }
        
        // Get active users (posted in last 30 days)
        const activeUsers = await Post.aggregate([
            {
                $match: {
                    userId: { $nin: excludeIds },
                    createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
                }
            },
            { $group: { _id: '$userId', postCount: { $sum: 1 } } },
            { $sort: { postCount: -1 } },
            { $limit: limit }
        ]);

        const activeUserIds = activeUsers.map(u => u._id);
        
        // Get popular users
        const popularUsers = await User.find({
            _id: { $nin: excludeIds }
        })
        .sort({ followersCount: -1 })
        .select('_id')
        .limit(limit);

        const popularIds = popularUsers.map(u => u._id);
        
        // Calculate scores
        const scoreMap = new Map();
        
        mutualIds.forEach(id => {
            const mutual = mutualConnections.find(m => m._id.equals(id));
            scoreMap.set(id.toString(), (scoreMap.get(id.toString()) || 0) + (5 * mutual.count));
        });
        
        sameLocationIds.forEach(id => {
            scoreMap.set(id.toString(), (scoreMap.get(id.toString()) || 0) + 3);
        });
        
        activeUserIds.forEach(id => {
            scoreMap.set(id.toString(), (scoreMap.get(id.toString()) || 0) + 2);
        });
        
        popularIds.forEach(id => {
            scoreMap.set(id.toString(), (scoreMap.get(id.toString()) || 0) + 1);
        });
        
        // Sort by score and get top users
        const sortedIds = Array.from(scoreMap.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([id]) => new mongoose.Types.ObjectId(id));
        
        // Fill remaining slots with random users if needed
        if (sortedIds.length < limit) {
            const remainingCount = limit - sortedIds.length;
            const randomUsers = await User.find({
                _id: { $nin: [...excludeIds, ...sortedIds] }
            })
            .select('_id')
            .limit(remainingCount);

            sortedIds.push(...randomUsers.map(u => u._id));
        }
        
        // Fetch full user details
        const suggestions = await User.find({ _id: { $in: sortedIds } })
            .select('_id username fullname avatarUrl location')
            .lean();
        
        // Maintain order and add suggestion reasons
        const orderedSuggestions = sortedIds.map(id => 
            suggestions.find(user => user._id.equals(id))
        ).filter(Boolean);
        
        const suggestionsWithReason = orderedSuggestions.map(user => {
            const reasons = [];
            const userId = user._id.toString();

            if (mutualIds.some(id => id.toString() === userId)) {
                const mutual = mutualConnections.find(m => m._id.toString() === userId);
                reasons.push(`${mutual.count} mutual connection${mutual.count > 1 ? 's' : ''}`);
            }

            if (sameLocationIds.some(id => id.toString() === userId)) {
                reasons.push(`From ${user.location}`);
            }

            if (activeUserIds.some(id => id.toString() === userId)) {
                reasons.push('Active member');
            }

            if (popularIds.some(id => id.toString() === userId)) {
                reasons.push('Popular user');
            }

            return {
                ...user,
                suggestionReason: reasons[0] || 'Suggested for you'
            };
        });

        return res.status(200).json({ 
            suggestions: suggestionsWithReason,
            total: suggestionsWithReason.length
        });

    } catch (error) {
        console.error('Lỗi lấy đề xuất người dùng:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};