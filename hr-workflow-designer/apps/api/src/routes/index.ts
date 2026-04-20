import { Router } from "express";
import workflowRouter from "./workflowRoutes.js";
import automationRouter from "./automationRoutes.js";
import simulationRouter from "./simulationRoutes.js";
import healthRouter from "./healthRoutes.js";

const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/workflows", workflowRouter);
apiRouter.use("/automations", automationRouter);
apiRouter.use("/simulations", simulationRouter);

export default apiRouter;