import express from "express";
import {
  createUser,
  deleteUser,
  findUserById,
  getUsers,
  updateUser,
} from "../controllers/users.controller.js";
import { authenticate, hasRoles } from "../middlewares/auth.middleware.js";
// TODO (Task 6): import { authenticate, hasRoles } from "../middlewares/auth.middleware.js";

// Mounted on /api/users in app.ts
const router = express.Router();

// TODO (Task 6): every route of this file is ADMIN ONLY.
// Instead of repeating the middlewares on each line, you can protect the whole router once:
//   router.use(authenticate, hasRoles("admin"));

// Every route below: admin only
router.use(authenticate, hasRoles("admin"));

router.get("/", getUsers);
router.get("/:id", findUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);
router.delete("/:id", deleteUser);

export default router;
