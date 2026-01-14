import express from "express";
import {
    getPlantList,
    searchPlants,
    getPlantDetail,
    getPlantCareGuide,
    clearCache
} from '../controllers/PlantLibraryController.js'

const router = express.Router();

router.get('/plants', getPlantList);

router.get('/plants/search', searchPlants);

router.get('/plants/:id', getPlantDetail);

router.get('/plants/:id/care-guide', getPlantCareGuide);

router.get('/clear-cache', clearCache);

export default router;