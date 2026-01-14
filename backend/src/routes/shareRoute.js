import express from "express";
import {
    sharePost,
    sharePlant,
    shareDiary,
    getPostShares,
    deleteShare
} from "../controllers/shareController.js";

const router = express.Router();

router.post("/post/:postId", sharePost);

router.post("/plant/:plantId", sharePlant);

router.post("/plant/:plantId/diary/:diaryId", shareDiary);

router.get("/post/:postId/shares", getPostShares);

router.delete("/:shareId", deleteShare);

export default router;