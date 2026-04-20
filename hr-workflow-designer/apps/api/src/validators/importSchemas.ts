import { z } from "zod";
import { workflowPayloadSchema } from "./workflowSchemas.js";

export const importWorkflowBodySchema = z.object({
  schemaVersion: z.string().default("1.0"),
  workflow: workflowPayloadSchema
});