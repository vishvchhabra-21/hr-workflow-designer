import type { SimulationRun, SimulationStepLog } from "@prisma/client";

export const toSimulationResponse = (run: SimulationRun, steps: SimulationStepLog[]) => ({
  runId: run.id,
  status: run.status,
  startedAt: run.startedAt,
  completedAt: run.completedAt,
  steps: steps
    .sort((a, b) => a.stepOrder - b.stepOrder)
    .map((step) => ({
      id: step.id,
      nodeId: step.nodeId,
      nodeType: step.nodeType,
      status: step.status,
      message: step.message,
      stepOrder: step.stepOrder,
      timestamp: step.timestamp
    }))
});