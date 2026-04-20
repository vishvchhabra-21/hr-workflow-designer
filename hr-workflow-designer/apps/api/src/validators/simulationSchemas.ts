import { z } from "zod";
import { workflowEdgeSchema, workflowNodeSchema } from "./workflowSchemas.js";

export const simulationRunBodySchema = z
  .object({
    workflowId: z.string().uuid().optional(),
    workflowSnapshot: z
      .object({
        name: z.string().optional(),
        nodes: z.array(workflowNodeSchema).min(1),
        edges: z.array(workflowEdgeSchema)
      })
      .optional()
  })
  .refine((value) => value.workflowId || value.workflowSnapshot, {
    message: "Either workflowId or workflowSnapshot is required"
  });