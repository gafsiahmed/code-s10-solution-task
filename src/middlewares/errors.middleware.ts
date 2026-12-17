import { type Request, type Response, type NextFunction } from "express";
import mongoose from "mongoose";
import { HttpError } from "../utils/http-error.js";

// Gestionnaire 404 : appelé quand AUCUNE route n'a répondu (ex. GET /api/nope).
export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found.`,
  });
};

// Gestionnaire d'erreurs : Express le reconnaît parce qu'il a 4 paramètres (err, req, res, next).
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  // JSON mal formé : express.json() lève une SyntaxError
  // Errors we threw on purpose: new HttpError(404, "User not found.")
  if (err instanceof HttpError) {
    res.status(err.status).json({ message: err.message });
    return;
  }
  if (err instanceof SyntaxError) {
    res.status(400).json({ message: "Invalid JSON body." });
    return;
  }
  // Mongoose schema validation failed (required, min, max, enum...) -> 400
  if (err instanceof mongoose.Error.ValidationError) {
    res.status(400).json({
      message: "Validation error.",
      errors: Object.values(err.errors).map((e) => e.message),
    });
    return;
  }
  // A value could not be converted to the schema type (e.g. a bad ObjectId) -> 400
  if (err instanceof mongoose.Error.CastError) {
    res.status(400).json({ message: `Invalid value for "${err.path}".` });
    return;
  }
  // MongoDB unique index violation (e.g. same email twice) -> 409 Conflict
  if ((err as { code?: unknown }).code === 11000) {
    res.status(409).json({ message: "Resource already exists." });
    return;
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error." });
};
