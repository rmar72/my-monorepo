import "dotenv/config";
import express from "express";
import { connectDB } from "./db";
import userRoutes from "./routes/user.routes";

const app = express();
app.use(express.json());
app.use("/users", userRoutes);

(async () => {
  await connectDB();
  const port = process.env.PORT || 3001;
  app.listen(port, () => console.log(`API running on :${port}`));
})();
