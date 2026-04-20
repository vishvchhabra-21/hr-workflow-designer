import { Router } from "express";
import { simulationController } from "../controllers/simulationController.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { simulationRunBodySchema } from "../validators/simulationSchemas.js";

const simulationRouter = Router();
simulationRouter.post("/run", validateRequest({ body: simulationRunBodySchema }), simulationController.run);

export default simulationRouter;