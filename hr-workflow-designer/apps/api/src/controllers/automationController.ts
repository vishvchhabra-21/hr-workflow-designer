import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { automationService } from "../services/automationService.js";

export const automationController = {
  list: async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await automationService.listAutomations();
      res.status(StatusCodes.OK).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
};