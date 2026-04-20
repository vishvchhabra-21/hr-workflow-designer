import { StatusCodes } from "http-status-codes";
import { AppError } from "../utils/httpError.js";
import { workflowRepository } from "../repositories/workflowRepository.js";
import { workflowService } from "./workflowService.js";
import type { CreateWorkflowInput } from "../types/workflow.js";

export const importExportService = {
  exportWorkflow: async (id: string) => {
    const workflow = await workflowRepository.findById(id);
    if (!workflow) {
      throw new AppError(StatusCodes.NOT_FOUND, "WORKFLOW_NOT_FOUND", "Workflow not found");
    }

    return {
      schemaVersion: "1.0",
      exportedAt: new Date().toISOString(),
      workflow: {
        name: workflow.name,
        description: workflow.description ?? undefined,
        status: workflow.status,
        nodes: workflow.nodes.map((node) => ({
          id: node.id,
          type: node.type,
          label: node.label,
          position: { x: node.positionX, y: node.positionY },
          config: node.config
        })),
        edges: workflow.edges.map((edge) => ({
          id: edge.id,
          source: edge.sourceNodeId,
          target: edge.targetNodeId,
          label: edge.label ?? undefined
        }))
      }
    };
  },

  importWorkflow: async (payload: { schemaVersion: string; workflow: CreateWorkflowInput }) => {
    if (payload.schemaVersion !== "1.0") {
      throw new AppError(StatusCodes.BAD_REQUEST, "UNSUPPORTED_SCHEMA_VERSION", "Unsupported import schema version");
    }

    return workflowService.createWorkflow(payload.workflow);
  }
};