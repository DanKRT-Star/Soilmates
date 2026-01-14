import mongoose from "mongoose";
import Follower from "../models/Follower.js";
import User from "../models/User.js";
import FollowRequest from "../models/FollowRequest.js";

export const sendFollowRequest = async (req, res) => {
    try {
        const {to} = req.body;
        const from = req.user._id;
        const toId = new mongoose.Types.ObjectId(to);

        if (from.toString() === toId.toString()) {
            return res.status(400).json({ message: 'Không thể gửi yêu cầu theo dõi chính mình' });
        }

        const userExists = await User.findById(toId);
        if (!userExists) {
            return res.status(404).json({ message: 'Người dùng không tồn tại' });
        }
        
        const existingRequest = await FollowRequest.findOne({ from, to: toId });
        if (existingRequest) {
            return res.status(409).json({ message: 'Yêu cầu theo dõi đã được gửi trước đó' });
        }

        const getAllFollowing = await Follower.findOne({ followerId: from, followingId: toId });
        if (getAllFollowing) {
            return res.status(409).json({ message: 'Bạn đã theo dõi người này' });
        }

        const request = await FollowRequest.create({ from, to: toId });
        console.log('Created request:', request);
        return res.status(201).json({ message: 'Yêu cầu theo dõi đã được gửi', request });

    } catch (error) {
        console.error('Lỗi gửi yêu cầu theo dõi:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const acceptFollowRequest = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { id: requestId } = req.params;
    const userId = req.user._id;

    const request = await FollowRequest.findById(requestId).session(session);
    if (!request) {
      await session.abortTransaction();
      return res.status(404).json({ message: 'Yêu cầu theo dõi không tồn tại' });
    }

    if (request.to.toString() !== userId.toString()) {
      await session.abortTransaction();
      return res.status(403).json({ message: 'Bạn không có quyền chấp nhận yêu cầu này' });
    }

    await Follower.create([{
      followerId: request.from,
      followingId: request.to
    }], { session });

    await User.findByIdAndUpdate(
      request.from,
      { $inc: { followingsCount: 1 } },
      { session }
    );

    await User.findByIdAndUpdate(
      request.to,
      { $inc: { followersCount: 1 } },
      { session }
    );

    await FollowRequest.findByIdAndDelete(requestId).session(session);

    await session.commitTransaction();

    const fromUser = await User
      .findById(request.from)
      .select('_id username fullname')
      .lean();

    res.status(200).json({
      message: 'Yêu cầu theo dõi đã được chấp nhận',
      newFollower: fromUser
    });

  } catch (error) {
    await session.abortTransaction();
    console.error('Lỗi chấp nhận yêu cầu theo dõi:', error);
    res.status(500).json({ message: 'Lỗi hệ thống' });
  } finally {
    session.endSession();
  }
};

export const declineFollowRequest = async (req, res) => {
    try {
        const { id: requestId } = req.params;
        const userId = req.user._id;
        const request = await FollowRequest.findById(requestId);
        if (!request) {
            return res.status(404).json({ message: 'Yêu cầu theo dõi không tồn tại' });
        }
        if (request.to.toString() !== userId.toString()) {
            return res.status(403).json({ message: 'Bạn không có quyền từ chối yêu cầu này' });
        }
        await FollowRequest.findByIdAndDelete(requestId);
        return res.sendStatus(204);
    } catch (error) {
        console.error('Lỗi từ chối yêu cầu theo dõi:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const unfollowUser = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { id: followingId } = req.params;
    const userId = req.user._id;

    const followRecord = await Follower.findOne({
      followerId: userId,
      followingId
    }).session(session);

    if (!followRecord) {
      await session.abortTransaction();
      return res.status(404).json({ message: 'Bạn chưa theo dõi người dùng này' });
    }

    await Follower.deleteOne({ _id: followRecord._id }).session(session);

    await User.findByIdAndUpdate(
      userId,
      { $inc: { followingsCount: -1 } },
      { session }
    );

    await User.findByIdAndUpdate(
      followingId,
      { $inc: { followersCount: -1 } },
      { session }
    );

    await session.commitTransaction();
    res.sendStatus(204);

  } catch (error) {
    await session.abortTransaction();
    console.error('Lỗi bỏ theo dõi:', error);
    res.status(500).json({ message: 'Lỗi hệ thống' });
  } finally {
    session.endSession();
  }
};

export const getAllFollowers = async (req, res) => {
    try {
        const userId = req.user._id;
        const followers = await Follower.find({ followingId: userId }).populate('followerId', '_id username fullname').lean();

        if (!followers.length) {
            return res.status(200).json({ message: 'Chưa có người theo dõi nào', followers: [] });
        }

        const formattedFollowers = followers.map(follower => ({
            _id: follower.followerId._id,
            username: follower.followerId.username,
            fullname: follower.followerId.fullname
        }));
        return res.status(200).json({ followers: formattedFollowers });
    } catch (error) {
        console.error('Lỗi lấy danh sách người theo dõi:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const getAllFollowings = async (req, res) => {
    try {
        const userId = req.user._id;
        const followings = await Follower.find({ followerId: userId }).populate('followingId', '_id username fullname').lean();

        if (!followings.length) {
            return res.status(200).json({ message: 'Chưa theo dõi ai', followings: [] });
        }

        const formattedFollowings = followings.map(following => ({
            _id: following.followingId._id,
            username: following.followingId.username,
            fullname: following.followingId.fullname
        }));
        return res.status(200).json({ followings: formattedFollowings });
    } catch (error) {
        console.error('Lỗi lấy danh sách người đang theo dõi:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const getAllFollowRequests = async (req, res) => {
    try {
        const userId = req.user._id;
        const requests = await FollowRequest.find({ to: userId }).populate('from', '_id username fullname').lean();
        if (!requests.length) {
            return res.status(200).json({ message: 'Chưa có yêu cầu theo dõi nào', requests: [] });
        }
        const formattedRequests = requests.map(request => ({
            _id: request._id,
            from: {
                _id: request.from._id,
                username: request.from.username,
                fullname: request.from.fullname
            }
        }));
        return res.status(200).json({ requests: formattedRequests });

    } catch (error) {
        console.error('Lỗi lấy danh sách yêu cầu theo dõi:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const getAllMyFollowRequests = async (req, res) => {
  try {
    const userId = req.user._id; // Sửa từ id thành _id

    const requests = await FollowRequest.find({ from: userId })
      .populate('to', '_id username fullname')
      .lean();

    if (!requests.length) {
      return res.status(200).json({ message: 'Chưa gửi yêu cầu theo dõi nào', requests: [] });
    }

    const formattedRequests = requests.map(request => ({
      _id: request._id,
      to: {
        _id: request.to._id,
        username: request.to.username,
        fullname: request.to.fullname
      }
    }));

    res.status(200).json({ requests: formattedRequests });
  } catch (err) {
    console.error('Lỗi lấy yêu cầu đã gửi:', err);
    res.status(500).json({ message: 'Lỗi hệ thống' });
  }
};

export const cancelFollowRequest = async (req, res) => {
  try {
    const from = req.user._id;
    const { toUserId } = req.params;

    const deleted = await FollowRequest.findOneAndDelete({
      from,
      to: toUserId
    });

    if (!deleted) {
      return res.status(404).json({ message: "Yêu cầu theo dõi không tồn tại" });
    }

    res.sendStatus(204);
  } catch (error) {
    console.error('Lỗi hủy yêu cầu theo dõi:', error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};