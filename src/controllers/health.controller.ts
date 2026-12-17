import { type Request, type Response } from "express";

// GET /api/health
export const getHealth = (req: Request, res: Response) => {
  res.status(200).json({
    message: "API is running.",
    data: { status: "ok" },
  });
};
