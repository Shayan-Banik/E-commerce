// auth.controller.ts
import type { Request, Response } from "express";
import { getAuth } from "@clerk/express";
import { AppError } from "../utils/AppError.js";
import { ok } from "../utils/envelope.js";
import { getMeService, syncUserService } from "../services/auth.service.js";

export const syncUser = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);

  if (!userId) {
    throw new AppError(401, "Unauthorized access!");
  }

  const user = await syncUserService(userId);

  res.status(200).json(
    ok({
      user,
    })
  );
};

export const getMe = async (req: Request, res: Response) => {
  const { userId } = getAuth(req);

  if (!userId) {
    throw new AppError(401, "Unauthorized access!");
  }

  const user = await getMeService(userId);

  res.status(200).json(
    ok({
      user,
    })
  ); 

};