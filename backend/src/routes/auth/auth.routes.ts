import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { getMe, syncUser } from "../../controllers/auth.controller.js";

export const authRouter = Router();

// Sync user data from Clerk to our database
authRouter.post('/sync', requireAuth, asyncHandler(syncUser));

// Get the authenticated user
authRouter.get('/me', requireAuth, asyncHandler(getMe));