import type { Request, Response, NextFunction } from "express";
import morgan from "morgan";

export const requestLogger = morgan("dev");

export const requestContextLogger = (req: Request, _res: Response, next: NextFunction): void => {
  req.requestTime = new Date().toISOString();
  next();
};