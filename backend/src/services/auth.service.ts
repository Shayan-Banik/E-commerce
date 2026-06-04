import { clerkClient } from "@clerk/express";
import { User } from "../models/user.model.js";

// Service to synchronize user data from Clerk to the database(MongoDB)
export const syncUserService = async (userId: string) => {
  const clerkUser = await clerkClient.users.getUser(userId);

  const extractEmailFromUserInfo =
    clerkUser.emailAddresses.find(
      (email) => email.id === clerkUser.primaryEmailAddressId,
    ) || clerkUser.emailAddresses[0];

  const email = extractEmailFromUserInfo.emailAddress;

  const fullName = [clerkUser.firstName, clerkUser.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  const name = fullName || clerkUser.username;

  const raw = process.env.ADMIN_EMAIL || "";

  const adminEmail = new Set(
    raw
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean),
  );

  // Check if the user already exists in the database
  // If the user exists, update their information; otherwise, create a new user with the appropriate *(role)
  const existingUser = await User.findOne({
    clerkUserId: userId,
  });

  const shouldBeAdmin = email ? adminEmail.has(email.toLowerCase()) : false;

  const nextRole =
    existingUser?.role === "admin"
      ? "admin"
      : shouldBeAdmin
        ? "admin"
        : existingUser?.role || "user";

  const newDbUser = await User.findOneAndUpdate(
    { clerkUserId: userId },
    {
      clerkUserId: userId,
      name,
      email,
      role: nextRole,
    },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    },
  );

  return {
    id: newDbUser._id,
    clerkUserId: newDbUser.clerkUserId,
    name: newDbUser.name,
    email: newDbUser.email,
    role: newDbUser.role,
  };
};

export const getMeService = async (userId: string) => {
  const dbUser = await User.findOne({ clerkUserId: userId });

  if (!dbUser) {
    throw new Error("User not found in the database!");
  }
  return {
    id: dbUser._id,
    clerkUserId: dbUser.clerkUserId,
    name: dbUser.name,
    email: dbUser.email,
    role: dbUser.role,
  };
};
