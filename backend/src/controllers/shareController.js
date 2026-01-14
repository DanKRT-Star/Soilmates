import Post from "../models/Post.js";
import Plant from "../models/Plant.js";

export const sharePost = async (req, res) => {
    try {
        const userId = req.user._id;
        const { postId } = req.params;
        const { content } = req.body;
        const originalPost = await Post.findById(postId);
        if (!originalPost) {
            return res.status(404).json({ message: 'Bài viết không tồn tại' });
        }
        if (originalPost.privatized && originalPost.userId.toString() !== userId.toString()) {
            return res.status(403).json({ message: 'Không thể share bài viết riêng tư' });
        }
        const sharePost = await Post.create({
            userId,
            content: content || '',
            isShared: true,
            sharedType: 'post',
            sharedPost: postId,
            privatized: false
        });
        await Post.findByIdAndUpdate(postId, { $inc: { shareCount: 1 } });

        await sharePost.populate([
            { path: 'userId', select: 'username fullname avatarUrl' },
            { 
                path: 'sharedPost', 
                populate: { path: 'userId', select: 'username fullname avatarUrl' }
            }
        ]);

        return res.status(201).json(sharePost);
    } catch (error) {
        console.error('Lỗi share post:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const sharePlant = async (req, res) => {
    try {
        const userId = req.user._id;
        const { plantId } = req.params;
        const { content } = req.body;
        const plant = await Plant.findById(plantId);
        if (!plant) {
            return res.status(404).json({ message: 'Cây không tồn tại' });
        }
        if (plant.privatized && plant.userId.toString() !== userId.toString()) {
            return res.status(403).json({ message: 'Không thể share cây riêng tư' });
        }
        const sharePost = await Post.create({
            userId,
            content: content || '',
            isShared: true,
            sharedType: 'plant',
            sharedPlant: plantId,
            privatized: false
        });

        // Populate thông tin
        await sharePost.populate([
            { path: 'userId', select: 'username fullname avatarUrl' },
            { 
                path: 'sharedPlant',
                select: 'name description imageUrl userId createdAt',
                populate: { path: 'userId', select: 'username fullname' }
            }
        ]);

        return res.status(201).json(sharePost);
    } catch (error) {
        console.error('Lỗi share plant:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const shareDiary = async (req, res) => {
    try {
        const userId = req.user._id;
        const { plantId, diaryId } = req.params;
        const { content } = req.body;
        const plant = await Plant.findById(plantId);
        if (!plant) {
            return res.status(404).json({ message: 'Cây không tồn tại' });
        }

        const diaryEntry = plant.growDiary.id(diaryId);
        if (!diaryEntry) {
            return res.status(404).json({ message: 'Nhật ký không tồn tại' });
        }
        if (diaryEntry.privatized && plant.userId.toString() !== userId.toString()) {
            return res.status(403).json({ message: 'Không thể share nhật ký riêng tư' });
        }
        const sharePost = await Post.create({
            userId,
            content: content || '',
            isShared: true,
            sharedType: 'diary',
            sharedDiary: {
                plantId: plantId,
                diaryId: diaryId
            },
            privatized: false
        });
        await sharePost.populate('userId', 'username fullname avatarUrl');

        const response = sharePost.toObject();
        response.sharedDiary.plant = {
            _id: plant._id,
            name: plant.name,
            userId: plant.userId
        };
        response.sharedDiary.entry = {
            _id: diaryEntry._id,
            date: diaryEntry.date,
            note: diaryEntry.note,
            photoUrl: diaryEntry.photoUrl
        };

        return res.status(201).json(response);
    } catch (error) {
        console.error('Lỗi share diary:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const getPostShares = async (req, res) => {
    try {
        const { postId } = req.params;

        const shares = await Post.find({
            isShared: true,
            sharedType: 'post',
            sharedPost: postId
        })
        .populate('userId', 'username fullname avatarUrl')
        .sort({ createdAt: -1 });

        return res.status(200).json({
            shareCount: shares.length,
            shares
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách share:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const deleteShare = async (req, res) => {
    try {
        const userId = req.user._id;
        const { shareId } = req.params;

        const sharePost = await Post.findOne({
            _id: shareId,
            userId,
            isShared: true
        });

        if (!sharePost) {
            return res.status(404).json({ message: 'Bài share không tồn tại' });
        }
        if (sharePost.sharedType === 'post' && sharePost.sharedPost) {
            await Post.findByIdAndUpdate(
                sharePost.sharedPost,
                { $inc: { shareCount: -1 } }
            );
        }

        await sharePost.deleteOne();
        return res.sendStatus(204);
    } catch (error) {
        console.error('Lỗi xóa share:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};