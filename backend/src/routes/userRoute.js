import express from "express";
import { authMe, getUserById, searchUsers, updateMe, getSuggestedUsers } from "../controllers/userController.js";
import upload from "../middlewares/uploadImage.js";

const router = express.Router();

router.get('/me', authMe);
router.put("/me", upload.any(), updateMe);
router.get('/search', searchUsers);
router.get('/suggestions', getSuggestedUsers);
router.get('/:id', getUserById);

export default router;