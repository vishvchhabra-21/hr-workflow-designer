import type { NodeType, Prisma, SimulationStatus, StepStatus } from "@prisma/client";
import { prisma } from "../config/prisma.js";

export const simulationRepository = {
  createRun: async (params: {
    workflowId: string;
    status: SimulationStatus;
    inputSnapshot: Prisma.InputJsonValue;
  }) => {
    return prisma.simulationRun.create({
      data: {
        workflowId: params.workflowId,
        status: params.status,
        inputSnapshot: params.inputSnapshot
      }
    });
  },

  updateRunStatus: async (runId: string, status: SimulationStatus) => {
    return prisma.simulationRun.update({
      where: { id: runId },
      data: {
        status,
        completedAt: status === "RUNNING" ? null : new Date()
      }
    });
  },

  createStepLogs: async (
    runId: string,
    steps: Array<{
      nodeId?: string;
      nodeType?: NodeType;
      status: StepStatus;
      message: string;
      stepOrder: number;
    }>
  ) => {
    if (steps.length === 0) {
      return;
    }

    await prisma.simulationStepLog.createMany({
      data: steps.map((step) => ({
        simulationRunId: runId,
        nodeId: step.nodeId,
        nodeType: step.nodeType,
        status: step.status,
        message: step.message,
        stepOrder: step.stepOrder
      }))
    });
  },

  listStepsByRunId: async (runId: string) => {
    return prisma.simulationStepLog.findMany({
      where: { simulationRunId: runId },
      orderBy: { stepOrder: "asc" }
    });
  }
};
