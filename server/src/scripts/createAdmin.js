import mongoose from "mongoose";
import { env } from "../config/env.js";
import User from "../models/User.js";

const createAdmin = async () => {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Talent AI Admin";

  if (!email || !password) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env first");
  }
  if (password.length < 6) {
    throw new Error("ADMIN_PASSWORD must be at least 6 characters long");
  }

  await mongoose.connect(env.MONGO_URI);
  const existingAdmin = await User.findOne({ email });
  if (existingAdmin) {
    throw new Error(`An account already exists for ${email}`);
  }

  await User.create({ name, email, password, role: "admin", status: "Active" });
  console.log(`Admin account created for ${email}`);
};

createAdmin()
  .catch((error) => {
    console.error(`Admin setup failed: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
