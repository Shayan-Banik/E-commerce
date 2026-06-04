import { getAuth } from "@clerk/express";
import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// Middleware to check if the user is authenticated
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const { userId } = getAuth(req);

  if (!userId) {
    return next(new AppError(401, "Unauthorized access!"));
  }
  next();
}
// Helper function to get the authenticated user from the database
export async function getDbUser(req: Request) {
  const { userId } = getAuth(req);
  if (!userId) throw new AppError(401, "Unauthorized access!");

  const dbUser = await User.findOne({ clerkUserId: userId });

  if (!dbUser) {
    throw new AppError(404, "User not found in the database!");
  }

  return dbUser;
}

//logged in user + admin access
// Middleware to check if the user has admin access
export const requireAdmin = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction) => {
    const extractDbUser = await getDbUser(req);

    if (extractDbUser.role !== "admin") {
      throw new AppError(403, "Forbidden! Admin access required.");
    }

    next();
  },
);
