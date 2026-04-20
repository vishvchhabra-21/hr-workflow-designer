import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { workflowService } from "../services/workflowService.js";
import { importExportService } from "../services/importExportService.js";

export const workflowController = {
  list: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await workflowService.listWorkflows({
        page: req.query.page ? Number(req.query.page) : undefined,
        limit: req.query.limit ? Number(req.query.limit) : undefined,
        search: req.query.search ? String(req.query.search) : undefined,
        status: req.query.status ? (String(req.query.status) as "DRAFT" | "ACTIVE" | "ARCHIVED") : undefined
      });

      res.status(StatusCodes.OK).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },

  getById: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await workflowService.getWorkflowById(req.params.id);
      res.status(StatusCodes.OK).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },

  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await workflowService.createWorkflow(req.body);
      res.status(StatusCodes.CREATED).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },

  update: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await workflowService.updateWorkflow(req.params.id, req.body);
      res.status(StatusCodes.OK).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },

  remove: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await workflowService.deleteWorkflow(req.params.id);
      res.status(StatusCodes.NO_CONTENT).send();
    } catch (error) {
      next(error);
    }
  },

  exportById: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await importExportService.exportWorkflow(req.params.id);
      res.status(StatusCodes.OK).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },

  importWorkflow: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await importExportService.importWorkflow(req.body);
      res.status(StatusCodes.CREATED).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
};