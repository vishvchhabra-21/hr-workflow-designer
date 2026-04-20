import { Router } from "express";
import { workflowController } from "../controllers/workflowController.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { paginationQuerySchema, idParamSchema } from "../validators/commonSchemas.js";
import { createWorkflowBodySchema, updateWorkflowBodySchema } from "../validators/workflowSchemas.js";
import { importWorkflowBodySchema } from "../validators/importSchemas.js";

const workflowRouter = Router();

workflowRouter.get("/", validateRequest({ query: paginationQuerySchema }), workflowController.list);
workflowRouter.post("/", validateRequest({ body: createWorkflowBodySchema }), workflowController.create);
workflowRouter.post("/import", validateRequest({ body: importWorkflowBodySchema }), workflowController.importWorkflow);
workflowRouter.get("/:id/export", validateRequest({ params: idParamSchema }), workflowController.exportById);
workflowRouter.get("/:id", validateRequest({ params: idParamSchema }), workflowController.getById);
workflowRouter.put(
  "/:id",
  validateRequest({ params: idParamSchema, body: updateWorkflowBodySchema }),
  workflowController.update
);
workflowRouter.delete("/:id", validateRequest({ params: idParamSchema }), workflowController.remove);

export default workflowRouter;
