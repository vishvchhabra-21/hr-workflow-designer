import type { NodeType } from "../types/node";

export const NODE_LABELS: Record<NodeType, string> = {
  START: "Start",
  TASK: "Task",
  APPROVAL: "Approval",
  AUTOMATED: "Automated",
  END: "End"
};

export const NODE_COLORS: Record<NodeType, string> = {
  START: "#16a34a",
  TASK: "#2563eb",
  APPROVAL: "#d97706",
  AUTOMATED: "#7c3aed",
  END: "#dc2626"
};