import express from "express";
import { getAQIPrediction } from "../controllers/predictionController.js";

const router = express.Router();

// POST → /api/predictions
router.post("/", getAQIPrediction);

export default router;
