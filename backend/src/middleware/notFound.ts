import type { Request, Response } from "express";
import { fail } from "../utils/envelope.js";

export const notFound = (req: Request, res: Response) => {
  res.status(404).json(fail(`Route ${req.method} not found`));
};
