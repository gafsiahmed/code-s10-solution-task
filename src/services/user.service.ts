import { userModel, type IUserInput, type IUserUpdate } from "../models/users.models.js";
import { hashPassword } from "../utils/password.js";

// GET all users (newest first). The password is excluded thanks to `select: false`.
export async function findAllUsers() {
  return await userModel.find().sort({ createdAt: -1 });
}

// GET one user by its MongoDB _id (null when it does not exist)
export async function getUserById(id: string) {
  return await userModel.findById(id);
}

// Find a user by email.
// withPassword = true is needed by the login (Task 6) to compare the password hash.
export async function findUserByEmail(email: string, withPassword = false) {
  const query = userModel.findOne({ email: email.trim().toLowerCase() });
  if (withPassword) {
    query.select("+password");
  }
  return await query;
}

// POST: create a user
export async function insertUser(input: IUserInput) {
  const hashedPassword = await hashPassword(input.password);
  return await userModel.create({ ...input, password: hashedPassword });
}
// PUT: update some fields of a user. Returns the updated user, or null if not found.
export async function updateUser(id: string, input: IUserUpdate) {
  const changes: IUserUpdate = { ...input };
  if (changes.password) {
    changes.password = await hashPassword(changes.password);
  }
  return await userModel.findByIdAndUpdate(id, changes, {
    returnDocument: "after",
    runValidators: true,
  });
}

// DELETE: remove a user and return the deleted document (or null if not found)
export async function removeUser(id: string) {
  return await userModel.findByIdAndDelete(id);
}
