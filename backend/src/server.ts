import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./db/database.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { clerkMiddleware } from "@clerk/express";
import { authRouter } from "./routes/auth/auth.routes.js";

export const mainFunction = async () => {
  await connectDB();

  const app = express();
  const PORT = process.env.PORT || 5000;

  const corsOrigin = (process.env.CORS_ORIGINS || "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: corsOrigin,
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(morgan("dev"));
  app.use(clerkMiddleware());

  //auth routes
  app.use("/api/auth", authRouter);

  app.use(notFound);
  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

mainFunction().catch((error) => {
  console.error("Error starting the server:", error);
  process.exit(1);
});
