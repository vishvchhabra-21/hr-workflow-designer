import type { NodeType, StepStatus } from "@prisma/client";

export type ExecutionNode = {
  id: string;
  type: NodeType;
  label: string;
  config: Record<string, unknown>;
};

export type ExecutionEdge = {
  source: string;
  target: string;
};

export type ExecutionStep = {
  nodeId: string;
  nodeType: NodeType;
  status: StepStatus;
  message: string;
  stepOrder: number;
};

const nodeStep = (
  node: ExecutionNode,
  stepOrder: number
): Omit<ExecutionStep, "stepOrder"> & { stepOrder?: number } => {
  switch (node.type) {
    case "START":
      return { nodeId: node.id, nodeType: node.type, status: "SUCCESS", message: "Workflow execution started." };
    case "TASK":
      return {
        nodeId: node.id,
        nodeType: node.type,
        status: "PENDING_MANUAL",
        message: `Task '${node.label}' pending manual completion (simulated continuation).`
      };
    case "APPROVAL": {
      const threshold = Number(node.config.autoApproveThreshold ?? 0);
      const approved = threshold >= 50;
      return {
        nodeId: node.id,
        nodeType: node.type,
        status: approved ? "APPROVED" : "REJECTED",
        message: approved
          ? `Approval '${node.label}' approved (threshold ${threshold}).`
          : `Approval '${node.label}' rejected (threshold ${threshold}).`
      };
    }
    case "AUTOMATED": {
      const actionKey = String(node.config.actionKey ?? "unknown_action");
      return {
        nodeId: node.id,
        nodeType: node.type,
        status: "SUCCESS",
        message: `Automation '${actionKey}' executed successfully (simulated).`
      };
    }
    case "END":
      return { nodeId: node.id, nodeType: node.type, status: "SUCCESS", message: "Workflow execution completed." };
    default:
      return { nodeId: node.id, nodeType: node.type, status: "FAILED", message: "Unsupported node type." };
  }
};

export const executeGraph = (nodes: ExecutionNode[], edges: ExecutionEdge[]): ExecutionStep[] => {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const outgoing = new Map<string, string[]>();

  for (const node of nodes) {
    outgoing.set(node.id, []);
  }

  for (const edge of edges) {
    outgoing.get(edge.source)?.push(edge.target);
  }

  const startNode = nodes.find((node) => node.type === "START");
  if (!startNode) {
    return [];
  }

  const steps: ExecutionStep[] = [];
  let order = 1;
  const visited = new Set<string>();

  const dfs = (nodeId: string): void => {
    if (visited.has(nodeId)) {
      return;
    }

    visited.add(nodeId);
    const node = byId.get(nodeId);
    if (!node) {
      return;
    }

    const stepData = nodeStep(node, order);
    steps.push({
      nodeId: stepData.nodeId,
      nodeType: stepData.nodeType,
      status: stepData.status,
      message: stepData.message,
      stepOrder: order
    });
    order += 1;

    const nextTargets = outgoing.get(nodeId) ?? [];
    for (const targetId of nextTargets) {
      dfs(targetId);
    }
  };

  dfs(startNode.id);
  return steps;
};