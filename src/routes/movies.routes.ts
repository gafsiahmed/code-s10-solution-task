import express from "express";
import {
  createMovie,
  deleteMovie,
  findMovieById,
  getGenres,
  getMovies,
  updateMovie,
} from "../controllers/movies.controller.js";
import { authenticate, hasRoles } from "../middlewares/auth.middleware.js";
// TODO (Task 6): import { authenticate, hasRoles } from "../middlewares/auth.middleware.js";

// Mounted on /api/movies in app.ts
const router = express.Router();

// ---------------------------------------------------------------------------
// Task 6 - who can do what?
//   PUBLIC  : search / browse movies (GET routes below)
//   ADMIN   : create / update / delete a movie
// Authentication -> middleware `authenticate`  (who are you?    -> 401)
// Authorization  -> middleware `hasRoles(...)` (are you allowed? -> 403)
// ---------------------------------------------------------------------------

// GET /api/movies/genres -> 200 string[]
// (must be declared BEFORE "/:id", otherwise Express would treat "genres" as an id)
// GET /api/movies?q=&genre=&sort=&page=&pageSize= -> 200 IMoviePage   (public)
// GET /api/movies/:id -> 200 IMovie | 400 | 404   (public)

// Public
router.get("/genres", getGenres);
router.get("/", getMovies);
router.get("/:id", findMovieById);


// POST /api/movies -> 201 IMovie | 400 | 401 | 403
// TODO (Task 6): router.post("/", authenticate, hasRoles("admin"), createMovie);
// PUT /api/movies/:id -> 200 IMovie | 400 | 401 | 403 | 404
// TODO (Task 6): protect this route (admin only)
// DELETE /api/movies/:id -> 200 IMovie (the deleted movie) | 400 | 401 | 403 | 404
// TODO (Task 6): protect this route (admin only)

// Admin only
router.post("/", authenticate, hasRoles("admin" , "user"), createMovie);
router.put("/:id", authenticate, hasRoles("admin"), updateMovie);
router.delete("/:id", authenticate, hasRoles("admin"), deleteMovie);


export default router;
