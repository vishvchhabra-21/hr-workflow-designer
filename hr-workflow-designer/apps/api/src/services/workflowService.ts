import { StatusCodes } from "http-status-codes";
import type { Prisma, WorkflowStatus } from "@prisma/client";
import { workflowRepository } from "../repositories/workflowRepository.js";
import { toWorkflowDetail, toWorkflowSummary } from "../mappers/workflowMapper.js";
import { toPagination } from "../utils/pagination.js";
import { AppError } from "../utils/httpError.js";
import type { CreateWorkflowInput, UpdateWorkflowInput } from "../types/workflow.js";
import { validationService } from "./validationService.js";

const toPrismaGraph = (nodes: CreateWorkflowInput["nodes"], edges: CreateWorkflowInput["edges"]) => ({
  nodes: nodes.map((node) => ({
    ...node,
    config: node.config as Prisma.InputJsonValue
  })),
  edges
});

export const workflowService = {
  listWorkflows: async (query: { page?: number; limit?: number; search?: string; status?: WorkflowStatus }) => {
    const { page, limit, skip } = toPagination(query.page, query.limit);
    const { items, total } = await workflowRepository.list({
      search: query.search,
      status: query.status,
      skip,
      take: limit
    });

    return {
      items: items.map(toWorkflowSummary),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  },

  getWorkflowById: async (id: string) => {
    const workflow = await workflowRepository.findById(id);
    if (!workflow) {
      throw new AppError(StatusCodes.NOT_FOUND, "WORKFLOW_NOT_FOUND", "Workflow not found");
    }

    return toWorkflowDetail(workflow);
  },

  createWorkflow: async (payload: CreateWorkflowInput) => {
    await validationService.validateWorkflowGraph(payload.nodes, payload.edges);

    const workflow = await workflowRepository.createWithGraph({
      name: payload.name,
      description: payload.description,
      status: payload.status,
      graph: toPrismaGraph(payload.nodes, payload.edges)
    });

    return toWorkflowDetail(workflow);
  },

  updateWorkflow: async (id: string, payload: UpdateWorkflowInput) => {
    const existing = await workflowRepository.findById(id);
    if (!existing) {
      throw new AppError(StatusCodes.NOT_FOUND, "WORKFLOW_NOT_FOUND", "Workflow not found");
    }

    await validationService.validateWorkflowGraph(payload.nodes, payload.edges);

    const workflow = await workflowRepository.updateWithGraph(id, {
      name: payload.name,
      description: payload.description,
      status: payload.status,
      version: payload.version,
      graph: toPrismaGraph(payload.nodes, payload.edges)
    });

    return toWorkflowDetail(workflow);
  },

  deleteWorkflow: async (id: string) => {
    const existing = await workflowRepository.findById(id);
    if (!existing) {
      throw new AppError(StatusCodes.NOT_FOUND, "WORKFLOW_NOT_FOUND", "Workflow not found");
    }

    await workflowRepository.delete(id);
  }
};
