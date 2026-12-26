import mongoose from "mongoose";
import { env } from "./env.js";
import User from "../models/User.js";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(env.MONGO_URI);
    await User.collection.createIndex(
      { bootstrapAdmin: 1 },
      {
        unique: true,
        partialFilterExpression: { bootstrapAdmin: true },
        name: "unique_bootstrap_admin",
      }
    );
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`DB error: ${err.message}`);
    process.exit(1);
  }
};