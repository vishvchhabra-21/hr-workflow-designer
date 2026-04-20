import type { NodeType } from "./node";

export type SimulationStepStatus = "SUCCESS" | "PENDING_MANUAL" | "APPROVED" | "REJECTED" | "FAILED";

export type SimulationStep = {
  id: string;
  nodeId: string;
  nodeType: NodeType;
  status: SimulationStepStatus;
  message: string;
  stepOrder: number;
  timestamp: string;
};

export type SimulationResult = {
  runId: string;
  status: "RUNNING" | "COMPLETED" | "FAILED";
  startedAt: string;
  completedAt: string | null;
  steps: SimulationStep[];
};