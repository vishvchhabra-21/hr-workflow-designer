import type { StepStatus, SimulationStatus, NodeType } from "@prisma/client";

export type SimulationStepResult = {
  nodeId: string;
  nodeType: NodeType;
  status: StepStatus;
  message: string;
  stepOrder: number;
  timestamp: Date;
};

export type SimulationResult = {
  runId: string;
  status: SimulationStatus;
  startedAt: Date;
  completedAt: Date | null;
  steps: SimulationStepResult[];
};