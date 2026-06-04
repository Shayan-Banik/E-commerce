import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { fail } from "../utils/envelope.js";

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json(fail(err.message, "APP_ERROR"));
  }

  console.error("Unexpected error:", err);

  res
    .status(500)
    .json(fail("An unexpected error occurred", "INTERNAL_SERVER_ERROR"));
};
