import mongoose from "mongoose";

// MongoDB stores the leads only. Mongoose keeps one connection open and reuses it.
export async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set in .env.local");
  await mongoose.connect(process.env.MONGODB_URI, {
    dbName: process.env.MONGODB_DB || "rds_buildtech",
    serverSelectionTimeoutMS: 8000,
  });
}
