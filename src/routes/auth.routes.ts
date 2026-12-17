import express from "express";
import { login, me, register } from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
// TODO (Task 6 - step 7): import { authenticate } from "../middlewares/auth.middleware.js";

// Mounted on /api/auth in app.ts
const router = express.Router();

// POST /api/auth/register -> 201 { user, token } | 400 | 409   (public)
router.post("/register", register);

// POST /api/auth/login -> 200 { user, token } | 400 | 401   (public)
router.post("/login", login);

// GET /api/auth/me -> 200 IUser | 401 | 404   (any logged-in user: "user" or "admin")
// TODO (Task 6 - step 7): router.get("/me", authenticate, me);
router.get("/me", authenticate, me);

export default router;
