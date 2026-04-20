import { detectCycle, type GraphEdge, type GraphNode } from "./cycleDetection.js";

export type GraphValidationResult = {
  isValid: boolean;
  errors: string[];
  warnings: string[];
};

const requiredFieldMap: Record<GraphNode["type"], string[]> = {
  START: ["title"],
  TASK: ["title", "description", "assignee", "dueDate"],
  APPROVAL: ["title", "approverRole", "autoApproveThreshold"],
  AUTOMATED: ["title", "actionKey", "parameters"],
  END: ["endMessage", "summaryFlag"]
};

export const validateGraph = (nodes: GraphNode[], edges: GraphEdge[]): GraphValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (nodes.length === 0) {
    return { isValid: false, errors: ["Workflow must have at least one node."], warnings };
  }

  const startNodes = nodes.filter((node) => node.type === "START");
  const endNodes = nodes.filter((node) => node.type === "END");

  if (startNodes.length !== 1) {
    errors.push("Workflow must contain exactly one Start node.");
  }

  if (endNodes.length < 1) {
    errors.push("Workflow must contain at least one End node.");
  }

  const nodeIds = new Set(nodes.map((node) => node.id));
  const incoming = new Map<string, number>();
  const outgoing = new Map<string, number>();

  for (const nodeId of nodeIds) {
    incoming.set(nodeId, 0);
    outgoing.set(nodeId, 0);
  }

  for (const edge of edges) {
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
      errors.push(`Edge ${edge.id} references non-existent node.`);
      continue;
    }

    incoming.set(edge.target, (incoming.get(edge.target) ?? 0) + 1);
    outgoing.set(edge.source, (outgoing.get(edge.source) ?? 0) + 1);
  }

  for (const startNode of startNodes) {
    if ((incoming.get(startNode.id) ?? 0) > 0) {
      errors.push("Start node must not have incoming edges.");
    }
  }

  for (const endNode of endNodes) {
    if ((outgoing.get(endNode.id) ?? 0) > 0) {
      errors.push("End node must not have outgoing edges.");
    }
  }

  for (const node of nodes) {
    if ((incoming.get(node.id) ?? 0) === 0 && (outgoing.get(node.id) ?? 0) === 0) {
      warnings.push(`Node \"${node.label}\" is disconnected.`);
    }

    const required = requiredFieldMap[node.type] ?? [];
    for (const field of required) {
      if (!(field in node.config)) {
        errors.push(`Node \"${node.label}\" is missing required config field \"${field}\".`);
      }
    }
  }

  if (detectCycle(nodes, edges)) {
    errors.push("Workflow contains a cycle.");
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};