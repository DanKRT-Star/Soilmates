import express from "express";

import { 
    getAllFollowers,
    getAllFollowings,
    getAllFollowRequests,
    sendFollowRequest,
    acceptFollowRequest,
    declineFollowRequest,
    unfollowUser,
    getAllMyFollowRequests,
    cancelFollowRequest
 } from "../controllers/followerController.js";

const router = express.Router();
router.post("/requests", sendFollowRequest);
router.post("/requests/:id/accept", acceptFollowRequest);
router.post("/requests/:id/decline", declineFollowRequest);
router.delete("/requests/:id/unfollow", unfollowUser);
router.get("/", getAllFollowers);
router.get("/followings", getAllFollowings)
router.get("/requests", getAllFollowRequests);
router.get("/myrequests", getAllMyFollowRequests);
router.delete("/requests/:toUserId/cancel", cancelFollowRequest);


export default router;