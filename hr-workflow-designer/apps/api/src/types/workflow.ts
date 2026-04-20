import type { z } from "zod";
import type {
  createWorkflowBodySchema,
  updateWorkflowBodySchema,
  workflowEdgeSchema,
  workflowNodeSchema
} from "../validators/workflowSchemas.js";

export type WorkflowNodeInput = z.infer<typeof workflowNodeSchema>;
export type WorkflowEdgeInput = z.infer<typeof workflowEdgeSchema>;
export type CreateWorkflowInput = z.infer<typeof createWorkflowBodySchema>;
export type UpdateWorkflowInput = z.infer<typeof updateWorkflowBodySchema>;

export type WorkflowGraph = {
  id: string;
  name: string;
  description: string | null;
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
  version: number;
  createdAt: Date;
  updatedAt: Date;
  nodes: WorkflowNodeInput[];
  edges: WorkflowEdgeInput[];
};