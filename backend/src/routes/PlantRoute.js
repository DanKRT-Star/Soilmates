import express from "express";
import upload from "../middlewares/uploadImage.js";
import { 
    addMyPlant,
    getMyPlants,
    updateMyPlant,
    deleteMyPlant,
    addGrowDiaryEntry,
    updateGrowDiaryEntry,
    deleteGrowDiaryEntry,
    getMyPlantById,
    getUserPlants,
    getPublicPlantById
} from "../controllers/PlantController.js";

const router = express.Router();

// Public/specific routes first (before general routes)
router.get("/user/:userId", getUserPlants);
router.get("/public/:id", getPublicPlantById);

// General CRUD routes
router.post("/", upload.single('image'), addMyPlant);
router.get("/", getMyPlants);
router.get("/:id", getMyPlantById);
router.put("/:id/update", upload.any(), updateMyPlant);
router.delete("/:id/delete", deleteMyPlant);

// Diary routes
router.post("/:id/diary", upload.single('photo'), addGrowDiaryEntry);
router.put("/:id/diary/:entryId", upload.any(), updateGrowDiaryEntry);
router.delete("/:id/diary/:entryId", deleteGrowDiaryEntry);

export default router;