import { StatusCodes } from "http-status-codes";
import type { Prisma } from "@prisma/client";
import { AppError } from "../utils/httpError.js";
import { workflowRepository } from "../repositories/workflowRepository.js";
import { validationService } from "./validationService.js";
import { executeGraph } from "../utils/graphExecution.js";
import { simulationRepository } from "../repositories/simulationRepository.js";
import { toSimulationResponse } from "../mappers/simulationMapper.js";

type RunSimulationInput = {
  workflowId?: string;
  workflowSnapshot?: {
    name?: string;
    nodes: Array<{
      id: string;
      type: "START" | "TASK" | "APPROVAL" | "AUTOMATED" | "END";
      label: string;
      position: { x: number; y: number };
      config: Record<string, unknown>;
    }>;
    edges: Array<{
      id: string;
      source: string;
      target: string;
      label?: string;
    }>;
  };
};

type SnapshotNode = {
  id: string;
  type: "START" | "TASK" | "APPROVAL" | "AUTOMATED" | "END";
  label: string;
  position: { x: number; y: number };
  config: Record<string, unknown>;
};

type SnapshotEdge = {
  id: string;
  source: string;
  target: string;
  label?: string;
};

const toExecutionInput = (payload: { nodes: SnapshotNode[]; edges: SnapshotEdge[] }) => {
  return {
    nodes: payload.nodes.map((node) => ({
      id: node.id,
      type: node.type,
      label: node.label,
      config: node.config
    })),
    edges: payload.edges.map((edge) => ({
      source: edge.source,
      target: edge.target
    }))
  };
};

export const simulationService = {
  runSimulation: async (input: RunSimulationInput) => {
    let workflowId = input.workflowId;
    let nodes: SnapshotNode[] = [];
    let edges: SnapshotEdge[] = [];

    if (workflowId) {
      const workflow = await workflowRepository.findById(workflowId);
      if (!workflow) {
        throw new AppError(StatusCodes.NOT_FOUND, "WORKFLOW_NOT_FOUND", "Workflow not found");
      }

      nodes = workflow.nodes.map((node) => ({
        id: node.id,
        type: node.type,
        label: node.label,
        position: { x: node.positionX, y: node.positionY },
        config: node.config as Record<string, unknown>
      }));

      edges = workflow.edges.map((edge) => ({
        id: edge.id,
        source: edge.sourceNodeId,
        target: edge.targetNodeId,
        label: edge.label ?? undefined
      }));
    } else if (input.workflowSnapshot) {
      nodes = input.workflowSnapshot.nodes;
      edges = input.workflowSnapshot.edges;
    } else {
      throw new AppError(
        StatusCodes.BAD_REQUEST,
        "INVALID_SIMULATION_INPUT",
        "Either workflowId or workflowSnapshot is required"
      );
    }

    await validationService.validateWorkflowGraph(nodes, edges);

    const execution = toExecutionInput({ nodes, edges });
    const steps = executeGraph(execution.nodes, execution.edges);

    if (!workflowId) {
      return {
        runId: `transient-${Date.now()}`,
        status: "COMPLETED",
        startedAt: new Date(),
        completedAt: new Date(),
        steps: steps.map((step) => ({
          ...step,
          id: `${step.nodeId}-${step.stepOrder}`,
          timestamp: new Date()
        }))
      };
    }

    const startedRun = await simulationRepository.createRun({
      workflowId,
      status: "RUNNING",
      inputSnapshot: { nodes, edges } as Prisma.InputJsonValue
    });

    await simulationRepository.createStepLogs(
      startedRun.id,
      steps.map((step) => ({
        nodeId: step.nodeId,
        nodeType: step.nodeType,
        status: step.status,
        message: step.message,
        stepOrder: step.stepOrder
      }))
    );

    const completedRun = await simulationRepository.updateRunStatus(startedRun.id, "COMPLETED");
    const persistedSteps = await simulationRepository.listStepsByRunId(startedRun.id);

    return toSimulationResponse(completedRun, persistedSteps);
  }
};
