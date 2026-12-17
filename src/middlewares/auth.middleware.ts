// ============================================================================
//  TASK 6 - STEP 6 : authentication & authorization middlewares
// ============================================================================
//
//   authenticate      -> WHO are you?        no / bad / expired token -> 401 Unauthorized
//   hasRoles(...)     -> are you ALLOWED?    wrong role               -> 403 Forbidden
//
// Usage in a route file (order matters: authenticate ALWAYS comes first):
//   router.delete("/:id", authenticate, hasRoles("admin"), deleteMovie);

import { type NextFunction, type Request, type Response } from "express";
import { type Role } from "../models/users.models.js";
import { notImplemented } from "../utils/http-error.js";
import { verifyToken } from "../utils/jwt.js";

/**
 * Reads the token from the header   Authorization: Bearer <token>
 * and attaches the user to the request (req.user = { id, role }).
 *
 * TODO:
 *   1. const header = req.headers.authorization
 *   2. If the header is missing OR does not start with "Bearer "
 *        -> 401 { message: "Authentication required." }  and STOP (return)
 *   3. const token = header.slice(7)          // remove "Bearer " (7 characters)
 *   4. try {
 *        req.user = verifyToken(token)
 *        next()                                // let the request continue
 *      } catch {
 *        -> 401 { message: "Invalid or expired token." }
 *      }
 *
 * 💡 Tips
 *   - A middleware must ALWAYS either send a response OR call next(). Never both,
 *     never neither (the request would hang forever).
 *   - Don't call next() inside the try AND after the try/catch: you would run the
 *     controller twice -> "Cannot set headers after they are sent".
 *   - Bonus: if the user was deleted after the token was created, the token is still
 *     valid! For a stricter check, load the user from the DB (getUserById) here.
 */
// WHO are you? -> 401
export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    res.status(401).json({ message: "Authentication required." });
    return;
  }

  const token = header.slice(7);
  try {
    req.user = verifyToken(token);
  } catch {
    res.status(401).json({ message: "Invalid or expired token." });
    return;
  }
  next();
};

/**
 * Lets the request continue ONLY if req.user.role is one of the allowed roles.
 *   hasRoles("admin")            -> admins only
 *   hasRoles("user", "admin")    -> any logged-in user
 *
 * hasRoles is a "middleware factory": a function that RETURNS a middleware.
 * The returned function remembers `allowedRoles` (that's a closure).
 *
 * TODO (inside the returned function):
 *   1. If !req.user -> 401 { message: "Authentication required." }
 *      (it means someone forgot to put `authenticate` before hasRoles)
 *   2. If !allowedRoles.includes(req.user.role)
 *        -> 403 { message: "You are not allowed to do this." }
 *   3. Otherwise -> next()
 *
 * 💡 401 vs 403
 *   401 = "I don't know who you are"  -> log in (again).
 *   403 = "I know who you are, and the answer is no" -> logging in again won't help.
 */
// Are you ALLOWED? -> 403
export const hasRoles = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      res.status(401).json({ message: "Authentication required." });
      return;
    }
    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({ message: "You are not allowed to do this." });
      return;
    }
    next();
  };
};

