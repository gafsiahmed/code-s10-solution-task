// ============================================================================
//  TASK 6 - STEP 4 : the auth service (business logic of register / login)
// ============================================================================
//
// The service does NOT know about req / res. It receives plain values, talks to
// the database (through user.service.ts) and returns data or THROWS an HttpError.
// The errorHandler turns a thrown HttpError into the right HTTP response.

import { type HydratedDocument } from "mongoose";
import { type IUser } from "../models/users.models.js";
import { HttpError, notImplemented } from "../utils/http-error.js";
import { comparePassword } from "../utils/password.js";
import { generateToken } from "../utils/jwt.js";
import { findUserByEmail, insertUser } from "./user.service.js";

// Body of POST /api/auth/register (already validated by registerSchema)
export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

// Body of POST /api/auth/login (already validated by loginSchema)
export interface LoginInput {
  email: string;
  password: string;
}

// What register() and login() return to the controller
export interface AuthResult {
  user: HydratedDocument<IUser>;
  token: string;
}

/**
 * Creates a new account and logs the user in directly.
 *
 * TODO:
 *   1. Look for an existing user with the same email (findUserByEmail).
 *      If found -> throw new HttpError(409, "Email already in use.")
 *   2. Create the user with insertUser({ ...input, role: "user" })
 *      -> the role is FORCED to "user": a visitor can never register as admin.
 *      -> insertUser() hashes the password (step 3). Check it is done!
 *   3. Create a token: generateToken({ id: user.id, role: user.role })
 *   4. Return { user, token }
 *
 * 💡 Tip: user.id is the string version of user._id (a Mongoose virtual).
 */
export async function registerUser(input: RegisterInput): Promise<AuthResult> {
  if (await findUserByEmail(input.email)) {
    throw new HttpError(409, "Email already in use.");
  }
  const user = await insertUser({ ...input, role: "user" });
  const token = generateToken({ id: user.id, role: user.role });
  return { user, token };
}

/**
 * Checks the credentials and returns a token.
 *
 * TODO:
 *   1. Find the user by email WITH the password: findUserByEmail(input.email, true)
 *      (the password has `select: false` in the model, so it is not loaded by default)
 *   2. If no user -> throw new HttpError(401, "Invalid email or password.")
 *   3. const isValid = await comparePassword(input.password, user.password)
 *      If !isValid -> throw the SAME HttpError(401, "Invalid email or password.")
 *   4. Create a token and return { user, token }
 *
 * 💡 Tips
 *   - Same message for "unknown email" and "wrong password": otherwise an attacker
 *     can discover which emails have an account (user enumeration).
 *   - Returning `user` is safe: the toJSON transform of the model removes the password.
 */
export async function loginUser(input: LoginInput): Promise<AuthResult> {
  const user = await findUserByEmail(input.email, true);
  if (!user) {
    throw new HttpError(401, "Invalid email or password.");
  }
  const isValid = await comparePassword(input.password, user.password);
  if (!isValid) {
    throw new HttpError(401, "Invalid email or password.");
  }
  const token = generateToken({ id: user.id, role: user.role });
  return { user, token };
}

