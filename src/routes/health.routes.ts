import express from "express";
import { getHealth } from "../controllers/health.controller.js";

// Monté sur /api/health dans app.ts
const router = express.Router();

// GET /api/health -> 200 { message, data: { status: "ok" } }
router.get("/", getHealth);

export default router;
