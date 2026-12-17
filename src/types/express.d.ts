import { type AuthPayload } from "./auth.types.js";

// Provided (Task 6): teach TypeScript that `req.user` exists.
// Express's Request type has no "user" property. This "declaration merging" adds one,
// so after `authenticate` runs you can write `req.user.id` / `req.user.role` in any
// middleware or controller without a TypeScript error.
// It is optional (`?`) because on public routes nobody sets it.
declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

export {};
