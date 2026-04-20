import { Router } from "express";
import { prisma } from "../config/prisma.js";

const healthRouter = Router();

healthRouter.get("/", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ success: true, data: { status: "ok", db: "connected" } });
  } catch {
    res.status(500).json({ success: false, error: { code: "DB_UNAVAILABLE", message: "Database unavailable" } });
  }
});

export default healthRouter;