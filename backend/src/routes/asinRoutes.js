import express from "express";
import { fetchASIN, optimizeASIN, getHistory } from "../controllers/asinController.js";

const router = express.Router();

router.post("/fetch", fetchASIN);
router.post("/optimize", optimizeASIN);
router.get("/:asin/history", getHistory);

export default router;
