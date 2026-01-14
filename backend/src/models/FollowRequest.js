import mongoose from "mongoose";

const FollowerRequestSchema = new mongoose.Schema({
    from: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    to: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

FollowerRequestSchema.index({ from: 1, to: 1 }, { unique: true }); 
FollowerRequestSchema.index({ to: 1 });
FollowerRequestSchema.index({ from: 1 });

const FollowRequest = mongoose.model('FollowRequest', FollowerRequestSchema);
export default FollowRequest;
