// ============================================================================
//  TASK 6 - STEP 2 : JSON Web Tokens
// ============================================================================
//
// Install first:
//     npm install jsonwebtoken
//     npm install -D @types/jsonwebtoken
//
// Then uncomment the import below and complete the two functions.
//
// import jwt, { type SignOptions } from "jsonwebtoken";

import jwt, { type SignOptions } from "jsonwebtoken";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config.js";
import { type AuthPayload } from "../types/auth.types.js";

/**
 * Creates a signed token for a user.
 *   generateToken({ id: "665f...", role: "admin" }) -> "eyJhbGciOi...xxx.yyy.zzz"
 *
 * TODO:
 *   1. If JWT_SECRET is empty, throw an Error("JWT_SECRET is missing in .env")
 *   2. Return jwt.sign(payload, JWT_SECRET, { expiresIn: ... })
 *
 * 💡 Tips
 *   - The payload is only BASE64-encoded, not encrypted: never put the password in it.
 *   - TypeScript will refuse `expiresIn: JWT_EXPIRES_IN` (type string) because the
 *     library expects a value like "1h" | "7d" | number. Cast it:
 *         expiresIn: JWT_EXPIRES_IN as SignOptions["expiresIn"]
 *   - jwt.sign adds "iat" (issued at) and "exp" (expiration) to the payload for you.
 */
export function generateToken(payload: AuthPayload): string {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in .env");
  }
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN as SignOptions["expiresIn"],
  });
}

/**
 * Checks a token and returns its payload.
 *   verifyToken("eyJ...") -> { id: "665f...", role: "admin", iat: ..., exp: ... }
 *
 * TODO:
 *   1. Call jwt.verify(token, JWT_SECRET)
 *      -> it THROWS if the signature is wrong (token modified) or if it is expired
 *         (errors: JsonWebTokenError, TokenExpiredError)
 *   2. Return the decoded payload as AuthPayload
 *
 * 💡 Tips
 *   - jwt.verify returns `string | JwtPayload`. Check it is an object before using it:
 *         if (typeof decoded === "string") throw new Error("Invalid token payload");
 *   - Return only what you need: { id: decoded.id, role: decoded.role }
 *   - Don't catch the error here: let the `authenticate` middleware catch it and answer 401.
 */
export function verifyToken(token: string): AuthPayload {
  const decoded = jwt.verify(token, JWT_SECRET);
  if (typeof decoded === "string") {
    throw new Error("Invalid token payload");
  }
  return { id: decoded.id, role: decoded.role };
}
