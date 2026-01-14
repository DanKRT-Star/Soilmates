import Plant from "../models/Plant.js";
import Post from "../models/Post.js";
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryUtil.js';

export const getPosts = async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;
        const skip = (page - 1) * limit;

        const posts = await Post.find({ privatized: false })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit))
            .populate('userId', 'username fullname avatarUrl')
            .populate('imageUrl')
            .populate('comments.userId', 'username fullname avatarUrl')
            .populate({
                path: 'sharedPost',
                populate: { 
                    path: 'userId', 
                    select: 'username fullname avatarUrl' 
                }
            })
            .populate({
                path: 'sharedPlant',
                select: 'name description imageUrl userId createdAt',
                populate: { 
                    path: 'userId', 
                    select: 'username fullname' 
                }
            })
            .lean(); // Convert to plain JavaScript objects

        // Populate sharedDiary manually
        for (let post of posts) {
            if (post.sharedType === 'diary' && post.sharedDiary?.plantId) {
                try {
                    const plant = await Plant.findById(post.sharedDiary.plantId)
                        .select('name userId growDiary')
                        .lean();
                    
                    if (plant) {
                        const diaryEntry = plant.growDiary.find(
                            entry => entry._id.toString() === post.sharedDiary.diaryId.toString()
                        );
                        
                        post.sharedDiary = {
                            plantId: post.sharedDiary.plantId,
                            diaryId: post.sharedDiary.diaryId,
                            plant: {
                                _id: plant._id,
                                name: plant.name,
                                userId: plant.userId
                            },
                            entry: diaryEntry ? {
                                _id: diaryEntry._id,
                                date: diaryEntry.date,
                                note: diaryEntry.note,
                                photoUrl: diaryEntry.photoUrl
                            } : null
                        };
                    }
                } catch (err) {
                    console.error('Error populating diary:', err);
                    // Keep original sharedDiary if error occurs
                }
            }
        }

        const total = await Post.countDocuments({ privatized: false });

        return res.status(200).json({
            posts,
            currentPage: parseInt(page),
            totalPages: Math.ceil(total / limit),
            totalPosts: total
        });
    } catch (error) {
        console.error('Get posts error:', error);
        return res.status(500).json({ message: 'System error' });
    }
};

// Keep all other functions unchanged
export const createPost = async (req, res) => {
    try {
        const userId = req.user._id;
        const { content, privatized } = req.body;
        
        if (!content || content.trim().length === 0) {
            return res.status(400).json({ message: 'Content is required' });
        }

        let imageUrl = null;
        let imageId = null;

        const imageFile = req.file || (req.files && req.files.find(f => f.fieldname === 'image'));
        
        if (imageFile) {
            try {
                const uploadResult = await uploadToCloudinary(
                    imageFile.buffer,
                    userId.toString(),
                    'posts'
                );
                imageUrl = uploadResult.imageUrl;
                imageId = uploadResult.imageId;
            } catch (uploadError) {
                console.error('Upload error:', uploadError);
                return res.status(500).json({ message: 'Failed to upload image' });
            }
        }

        const newPost = await Post.create({
            userId,
            content: content.trim(),
            imageUrl,
            imageId,
            privatized: privatized === 'true' || privatized === true
        });

        await newPost.populate('userId', 'username fullname avatarUrl');

        return res.status(201).json(newPost);
    } catch (error) {
        console.error('Create post error:', error);
        return res.status(500).json({ message: 'System error' });
    }
};

export const getUserPosts = async (req, res) => {
    try {
        const userId = req.params.userId || req.user._id;
        const isOwnProfile = userId.toString() === req.user._id.toString();

        const query = { userId };
        if (!isOwnProfile) {
            query.privatized = false;
        }

        const posts = await Post.find(query)
            .sort({ createdAt: -1 })
            .populate('userId', 'username fullname avatarUrl')
            .populate('name imageUrl')
            .populate('comments.userId', 'username fullname avatarUrl')
            .populate({
                path: 'sharedPost',
                populate: { 
                    path: 'userId', 
                    select: 'username fullname avatarUrl' 
                }
            })
            .populate({
                path: 'sharedPlant',
                select: 'name description imageUrl userId createdAt',
                populate: { 
                    path: 'userId', 
                    select: 'username fullname' 
                }
            })
            .lean();

        // Populate sharedDiary manually for user posts too
        for (let post of posts) {
            if (post.sharedType === 'diary' && post.sharedDiary?.plantId) {
                try {
                    const plant = await Plant.findById(post.sharedDiary.plantId)
                        .select('name userId growDiary')
                        .lean();
                    
                    if (plant) {
                        const diaryEntry = plant.growDiary.find(
                            entry => entry._id.toString() === post.sharedDiary.diaryId.toString()
                        );
                        
                        post.sharedDiary = {
                            plantId: post.sharedDiary.plantId,
                            diaryId: post.sharedDiary.diaryId,
                            plant: {
                                _id: plant._id,
                                name: plant.name,
                                userId: plant.userId
                            },
                            entry: diaryEntry ? {
                                _id: diaryEntry._id,
                                date: diaryEntry.date,
                                note: diaryEntry.note,
                                photoUrl: diaryEntry.photoUrl
                            } : null
                        };
                    }
                } catch (err) {
                    console.error('Error populating diary:', err);
                }
            }
        }

        return res.status(200).json(posts);
    } catch (error) {
        console.error('Get user posts error:', error);
        return res.status(500).json({ message: 'System error' });
    }
};

export const getPostById = async (req, res) => {
    try {
        const postId = req.params.id;

        const post = await Post.findById(postId)
            .populate('userId', 'username fullname avatarUrl')
            .populate('name imageUrl')
            .populate('comments.userId', 'username fullname avatarUrl')
            .populate({
                path: 'sharedPost',
                populate: { 
                    path: 'userId', 
                    select: 'username fullname avatarUrl' 
                }
            })
            .populate({
                path: 'sharedPlant',
                select: 'name description imageUrl userId createdAt',
                populate: { 
                    path: 'userId', 
                    select: 'username fullname' 
                }
            })
            .lean();

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        if (post.privatized && post.userId._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'No access to this post' });
        }

        // Populate sharedDiary if needed
        if (post.sharedType === 'diary' && post.sharedDiary?.plantId) {
            try {
                const plant = await Plant.findById(post.sharedDiary.plantId)
                    .select('name userId growDiary')
                    .lean();
                
                if (plant) {
                    const diaryEntry = plant.growDiary.find(
                        entry => entry._id.toString() === post.sharedDiary.diaryId.toString()
                    );
                    
                    post.sharedDiary = {
                        plantId: post.sharedDiary.plantId,
                        diaryId: post.sharedDiary.diaryId,
                        plant: {
                            _id: plant._id,
                            name: plant.name,
                            userId: plant.userId
                        },
                        entry: diaryEntry ? {
                            _id: diaryEntry._id,
                            date: diaryEntry.date,
                            note: diaryEntry.note,
                            photoUrl: diaryEntry.photoUrl
                        } : null
                    };
                }
            } catch (err) {
                console.error('Error populating diary:', err);
            }
        }

        return res.status(200).json(post);
    } catch (error) {
        console.error('Get post error:', error);
        return res.status(500).json({ message: 'System error' });
    }
};

export const updatePost = async (req, res) => {
    try {
        const postId = req.params.id;
        const userId = req.user._id;
        const { content, privatized } = req.body;

        const post = await Post.findOne({ _id: postId, userId });
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        const imageFile = req.file || (req.files && req.files.find(f => f.fieldname === 'image'));
        
        if (imageFile) {
            try {
                if (post.imageId) {
                    await deleteFromCloudinary(post.imageId);
                }
                const uploadResult = await uploadToCloudinary(
                    imageFile.buffer,
                    userId.toString(),
                    'posts'
                );
                post.imageUrl = uploadResult.imageUrl;
                post.imageId = uploadResult.imageId;
            } catch (uploadError) {
                console.error('Upload error:', uploadError);
                return res.status(500).json({ message: 'Failed to upload image' });
            }
        }

        if (content !== undefined && content.trim() !== '') {
            post.content = content.trim();
        }
        if (privatized !== undefined) {
            post.privatized = privatized === 'true' || privatized === true;
        }

        await post.save();
        await post.populate('userId', 'username fullname avatarUrl');
        await post.populate('name imageUrl');
        await post.populate('comments.userId', 'username fullname avatarUrl');

        return res.status(200).json(post);
    } catch (error) {
        console.error('Update post error:', error);
        return res.status(500).json({ message: 'System error' });
    }
};

export const deletePost = async (req, res) => {
    try {
        const postId = req.params.id;
        const userId = req.user._id;

        const post = await Post.findOne({ _id: postId, userId });
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        if (post.imageId) {
            await deleteFromCloudinary(post.imageId);
        }

        await post.deleteOne();
        return res.sendStatus(204);
    } catch (error) {
        console.error('Delete post error:', error);
        return res.status(500).json({ message: 'System error' });
    }
};

export const toggleLikePost = async (req, res) => {
    try {
        const postId = req.params.id;
        const userId = req.user._id;

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        const likeIndex = post.likes.indexOf(userId);

        if (likeIndex > -1) {
            post.likes.splice(likeIndex, 1);
        } else {
            post.likes.push(userId);
        }
        await post.save();

        return res.status(200).json({
            liked: likeIndex === -1,
            likesCount: post.likes.length
        });
    } catch (error) {
        console.error('Toggle like error:', error);
        return res.status(500).json({ message: 'System error' });
    }
};

export const addComment = async (req, res) => {
    try {
        const postId = req.params.id;
        const userId = req.user._id;
        const { content } = req.body;

        if (!content || content.trim().length === 0) {
            return res.status(400).json({ message: 'Comment content is required' });
        }

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        post.comments.push({
            userId,
            content: content.trim()
        });

        await post.save();
        await post.populate('comments.userId', 'username fullname avatarUrl');

        return res.status(201).json(post.comments[post.comments.length - 1]);
    } catch (error) {
        console.error('Add comment error:', error);
        return res.status(500).json({ message: 'System error' });
    }
};

export const deleteComment = async (req, res) => {
    try {
        const { id: postId, commentId } = req.params;
        const userId = req.user._id;

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        const comment = post.comments.id(commentId);
        if (!comment) {
            return res.status(404).json({ message: 'Comment not found' });
        }
        if (comment.userId.toString() !== userId.toString() && 
            post.userId.toString() !== userId.toString()) {
            return res.status(403).json({ message: 'No permission to delete this comment' });
        }

        post.comments.pull(commentId);
        await post.save();

        return res.sendStatus(204);
    } catch (error) {
        console.error('Delete comment error:', error);
        return res.status(500).json({ message: 'System error' });
    }
};

export const getPostLikes = async (req, res) => {
    try {
        const postId = req.params.id;

        const post = await Post.findById(postId)
            .populate('likes', 'username fullname avatarUrl');

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        if (post.privatized && post.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'No access to this post' });
        }

        return res.status(200).json({
            likesCount: post.likes.length,
            users: post.likes
        });
    } catch (error) {
        console.error('Get post likes error:', error);
        return res.status(500).json({ message: 'System error' });
    }
};