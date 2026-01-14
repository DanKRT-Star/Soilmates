import express from "express";
import upload from "../middlewares/uploadImage.js";
import { 
    createPost,
    getPosts,
    getUserPosts,
    getPostById,
    updatePost,
    deletePost,
    toggleLikePost,
    addComment,
    deleteComment,
    getPostLikes
} from "../controllers/postController.js";

const router = express.Router();

router.post("/", upload.any(), createPost);

router.get("/", getPosts);

router.get("/user/:userId", getUserPosts);

router.get("/:id", getPostById);

router.put("/:id", upload.any(), updatePost);

router.delete("/:id", deletePost);

router.post("/:id/like", toggleLikePost);

router.get("/:id/likes", getPostLikes)

router.post("/:id/comments", addComment);

router.delete("/:id/comments/:commentId", deleteComment);

export default router;