import mongoose from "mongoose";

let isConnected = false;

export async function connectDB(uri = process.env.MONGODB_URI!) {
  if (isConnected) return;
  if (!uri) throw new Error("MONGODB_URI missing");
  await mongoose.connect(uri);
  isConnected = true;
  mongoose.connection.on("error", (err) => console.error("Mongo error:", err));
}

console.log("✅ MongoDB connected successfully");
