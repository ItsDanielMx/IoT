import { Router } from "express";
import { DataController } from "../controllers/dataController.js";

export const router = Router()

router.get('/data', DataController.getData)
router.post('/visualize', DataController.postData)