import { type Request, type Response } from "express";
import { isValidObjectId } from "mongoose";
import {
  findAllUsers,
  findUserByEmail,
  getUserById,
  insertUser,
  removeUser,
  updateUser as updateUserInDb,
} from "../services/user.service.js";
import { userCreateSchema, userUpdateSchema } from "../utils/validation.js";

// GET /api/users   (admin)
export const getUsers = async (req: Request, res: Response) => {
  res.status(200).json({ message: "Users fetched.", data: await findAllUsers() });
};

// GET /api/users/:id   (admin)
export const findUserById = async (req: Request, res: Response) => {
  const id = req.params.id as string;
  if (!isValidObjectId(id)) {
    res.status(400).json({ message: "Invalid user id." });
    return;
  }
  const user = await getUserById(id);
  if (!user) {
    res.status(404).json({ message: "User not found." });
    return;
  }
  res.status(200).json({ message: "User fetched.", data: user });
};

// POST /api/users   (admin)
export const createUser = async (req: Request, res: Response) => {
  const { error, value } = userCreateSchema.validate(req.body, { abortEarly: false });
  if (error) {
    res.status(400).json({
      message: "Validation error.",
      errors: error.details.map((detail) => detail.message),
    });
    return;
  }

  // The email must be unique -> 409 Conflict
  if (await findUserByEmail(value.email)) {
    res.status(409).json({ message: "Email already in use." });
    return;
  }

  res.status(201).json({ message: "User created.", data: await insertUser(value) });
};

// PUT /api/users/:id   (admin) - send only the fields to change
export const updateUser = async (req: Request, res: Response) => {
  const id = req.params.id as string;
  if (!isValidObjectId(id)) {
    res.status(400).json({ message: "Invalid user id." });
    return;
  }

  const { error, value } = userUpdateSchema.validate(req.body, { abortEarly: false });
  if (error) {
    res.status(400).json({
      message: "Validation error.",
      errors: error.details.map((detail) => detail.message),
    });
    return;
  }

  // If the email changes, it must not belong to ANOTHER user
  if (value.email) {
    const owner = await findUserByEmail(value.email);
    if (owner && owner.id !== id) {
      res.status(409).json({ message: "Email already in use." });
      return;
    }
  }

  const updatedUser = await updateUserInDb(id, value);
  if (!updatedUser) {
    res.status(404).json({ message: "User not found." });
    return;
  }
  res.status(200).json({ message: "User updated.", data: updatedUser });
};

// DELETE /api/users/:id   (admin)
export const deleteUser = async (req: Request, res: Response) => {
  const id = req.params.id as string;
  if (!isValidObjectId(id)) {
    res.status(400).json({ message: "Invalid user id." });
    return;
  }

  const deletedUser = await removeUser(id);
  if (!deletedUser) {
    res.status(404).json({ message: "User not found." });
    return;
  }
  res.status(200).json({ message: "User deleted.", data: deletedUser });
};
