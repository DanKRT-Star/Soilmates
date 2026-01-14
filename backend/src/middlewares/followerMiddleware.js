import Follower from './../models/Follower';

export const checkFollowerExists = async (req, res, next) => {
    const recipientId = req.body?.recipientId;
    const me = req.user.id;

    try {
        if (recipientId) {
            const follower = await Follower.findOne({
                where: {
                    followerId: me ,
                    followingId: recipientId,
                },
            });
            if (!follower) {
                return res.status(400).json({ message: 'Bạn chưa follow user này' });
            }
            next();
        }
    } catch (error) {
        console.error('Lỗi kiểm tra follower:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
}