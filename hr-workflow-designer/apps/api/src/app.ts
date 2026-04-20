import express from "express";
import cors from "cors";
import { API_PREFIX } from "./config/constants.js";
import { env } from "./config/env.js";
import apiRouter from "./routes/index.js";
import { requestContextLogger, requestLogger } from "./middleware/requestLogger.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

export const createApp = () => {
  const app = express();
  const allowedOrigins = env.CLIENT_ORIGIN.split(",").map((value) => value.trim());

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error("Not allowed by CORS"));
      },
      credentials: true
    })
  );

  app.use(express.json({ limit: "1mb" }));
  app.use(requestLogger);
  app.use(requestContextLogger);

  app.use(API_PREFIX, apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
