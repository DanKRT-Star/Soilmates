import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    content: {
        type: String,
        required: true,
        maxlength: 1000
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const PostSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    content: {
        type: String,
        required: true,
        maxlength: 2000
    },
    imageUrl: {
        type: String
    },
    imageId: {
        type: String
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    comments: [CommentSchema],
    privatized: {
        type: Boolean,
        default: false
    },
    isShared: {
        type: Boolean,
        default: false
    },
    sharedType: {
        type: String,
        enum: ['post', 'plant', 'diary', null],
        default: null
    },
    sharedPost: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post'
    },
    sharedPlant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'plants'
    },
    sharedDiary: {
        plantId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'plants'
        },
        diaryId: {
            type: mongoose.Schema.Types.ObjectId
        }
    },
    shareCount: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

PostSchema.index({ userId: 1, createdAt: -1 });
PostSchema.index({ createdAt: -1 });

const Post = mongoose.model('Post', PostSchema);
export default Post;