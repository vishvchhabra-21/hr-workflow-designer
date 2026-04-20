export type NodeType = "START" | "TASK" | "APPROVAL" | "AUTOMATED" | "END";

export type Position = { x: number; y: number };

export type StartNodeConfig = {
  title: string;
  metadata?: Record<string, string | number | boolean>;
};

export type TaskNodeConfig = {
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields?: Record<string, string | number | boolean>;
};

export type ApprovalNodeConfig = {
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
};

export type AutomatedNodeConfig = {
  title: string;
  actionKey: string;
  parameters: Record<string, string | number | boolean>;
};

export type EndNodeConfig = {
  endMessage: string;
  summaryFlag: boolean;
};

export type NodeConfig =
  | StartNodeConfig
  | TaskNodeConfig
  | ApprovalNodeConfig
  | AutomatedNodeConfig
  | EndNodeConfig;

export type WorkflowNodeDto = {
  id: string;
  type: NodeType;
  label: string;
  position: Position;
  config: NodeConfig;
};

export type WorkflowEdgeDto = {
  id: string;
  source: string;
  target: string;
  label?: string;
};