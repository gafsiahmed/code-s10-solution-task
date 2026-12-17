import Joi from "joi";
import { type IMovieInput } from "../models/movies.models.js";
import { ROLES, type IUserInput, type IUserUpdate } from "../models/users.models.js";
import { type LoginInput, type RegisterInput } from "../services/auth.service.js";

// ---------------------------------------------------------------------------
// Movies
// ---------------------------------------------------------------------------

// Body of POST / PUT /api/movies
export const movieSchema = Joi.object<IMovieInput>({
  title: Joi.string().min(3).max(30).required(),
  year: Joi.number().integer().min(1888).max(2050).required(),
  genres: Joi.array().items(Joi.string().trim().min(1).required()),
  durationMinutes: Joi.number().integer().min(1).required(),
  synopsis: Joi.string().required(),
  posterUrl: Joi.string(),
});

// ---------------------------------------------------------------------------
// Users (admin CRUD)
// ---------------------------------------------------------------------------

// bcrypt only uses the first 72 bytes of a password: longer passwords are refused.
const password = Joi.string().min(8).max(72);

// Body of POST /api/users
export const userCreateSchema = Joi.object<IUserInput>({
  name: Joi.string().trim().min(2).max(50).required(),
  email: Joi.string().trim().lowercase().email().required(),
  password: password.required(),
  role: Joi.string().valid(...ROLES).default("user"),
});

// Body of PUT /api/users/:id : every field is optional, but at least one is required
export const userUpdateSchema = Joi.object<IUserUpdate>({
  name: Joi.string().trim().min(2).max(50),
  email: Joi.string().trim().lowercase().email(),
  password: password,
  role: Joi.string().valid(...ROLES),
}).min(1);

// ---------------------------------------------------------------------------
// Auth (Task 6) - TODO: complete these two schemas
// ---------------------------------------------------------------------------

// Body of POST /api/auth/register
// TODO (Task 6): name (required, 2-50 chars), email (required, valid email),
//                password (required, 8-72 chars).
// ⚠️ Do NOT accept a "role" field here: anybody could register as "admin"!
export const registerSchema = Joi.object<RegisterInput>({
  name: Joi.string().trim().min(2).max(50).required(),
  email: Joi.string().trim().lowercase().email().required(),
  password: password.required(),
});


// Body of POST /api/auth/login
// TODO (Task 6): email (required, valid email), password (required string)
export const loginSchema = Joi.object<LoginInput>({
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().required(),
});

