import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { simulationService } from "../services/simulationService.js";

export const simulationController = {
  run: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await simulationService.runSimulation(req.body);
      res.status(StatusCodes.OK).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
};