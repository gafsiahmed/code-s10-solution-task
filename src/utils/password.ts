// ============================================================================
//  TASK 6 - STEP 1 : password hashing with bcrypt
// ============================================================================
//
// Install first (in the project folder):
//     npm install bcrypt
//     npm install -D @types/bcrypt
// (If `npm install bcrypt` fails on your Windows machine, use the pure-JS twin:
//     npm install bcryptjs      -> same API: hash() / compare(). Types are included.)
//
// Then uncomment the import below and complete the two functions.
//
// import bcrypt from "bcrypt";

import bcrypt from "bcrypt";

// "Cost factor": bcrypt runs 2^10 = 1024 rounds. Higher = slower = harder to brute-force.
// 10-12 is a good value in 2026. Each +1 doubles the time.
export const SALT_ROUNDS = 10;

/**
 * Turns a plain password into a bcrypt hash.
 *   hashPassword("superSecret123") -> "$2b$10$Xc0...(60 chars)"
 *
 * TODO:
 *   1. Call bcrypt.hash(plainPassword, SALT_ROUNDS)  (it returns a Promise<string>)
 *   2. Return the hash
 *
 * 💡 Tips
 *   - bcrypt generates a random SALT for you and stores it INSIDE the hash string.
 *     That's why hashing the same password twice gives two different hashes.
 *   - Use the async version (hash), never hashSync, in an API: hashSync blocks the
 *     event loop and freezes ALL the other requests while it computes.
 */
export async function hashPassword(plainPassword: string): Promise<string> {
  return await bcrypt.hash(plainPassword, SALT_ROUNDS);
}


/**
 * Checks if a plain password matches a hash stored in the database.
 *   comparePassword("superSecret123", user.password) -> true | false
 *
 * TODO:
 *   1. Return the result of bcrypt.compare(plainPassword, hashedPassword)
 *
 * 💡 Tips
 *   - You can NOT "decrypt" a hash. compare() re-hashes the plain password with the
 *     salt found inside the stored hash, then compares the two results.
 *   - Order matters: compare(PLAIN, HASH), not the opposite.
 */
export async function comparePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(plainPassword, hashedPassword);
}
