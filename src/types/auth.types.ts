import { type Role } from "../models/users.models.js";

// What we store INSIDE the JWT, and what `authenticate` attaches to req.user.
// Keep it small and NEVER put secrets in it (password, hash...):
// a JWT is signed, not encrypted -> anybody can read its payload on https://jwt.io
export interface AuthPayload {
  id: string; // the user's MongoDB _id
  role: Role; // "user" | "admin"
}
