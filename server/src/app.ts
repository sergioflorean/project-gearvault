import { env } from "./config/env.js";

import express from "express";
import mongoose from "mongoose";

import { notFoundHandler, errorHandler } from "./middleware/error.js";
import routes from "./routes/index.js";
import cors from "cors";

const app = express();
app.set("trust proxy", 1);

app.use(
  cors({
    origin: env.CLIENT_URL,
  }),
);

app.use(express.json());
app.use(routes);

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "GearVault server is running",
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = env.PORT;

mongoose
  .connect(env.MONGO_URI, {
    maxPoolSize: 10,
  })
  .then(() => {
    console.log("MongoDB connected successfully");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });

export default app;
