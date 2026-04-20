import type { Edge } from "@xyflow/react";
import type { WorkflowNodeData } from "../store/workflowStore";

export type ValidationResult = {
  isValid: boolean;
  errors: string[];
  warnings: string[];
};

const hasCycle = (nodeIds: string[], edges: Edge[]): boolean => {
  const adjacency = new Map<string, string[]>();
  nodeIds.forEach((id) => adjacency.set(id, []));
  edges.forEach((edge) => {
    if (adjacency.has(edge.source) && adjacency.has(edge.target)) {
      adjacency.get(edge.source)?.push(edge.target);
    }
  });

  const visited = new Set<string>();
  const stack = new Set<string>();

  const dfs = (id: string): boolean => {
    if (stack.has(id)) {
      return true;
    }
    if (visited.has(id)) {
      return false;
    }
    visited.add(id);
    stack.add(id);
    const next = adjacency.get(id) ?? [];
    for (const neighbor of next) {
      if (dfs(neighbor)) {
        return true;
      }
    }
    stack.delete(id);
    return false;
  };

  return nodeIds.some((id) => !visited.has(id) && dfs(id));
};

export const validateWorkflowGraph = (
  nodes: Array<{ id: string; data: WorkflowNodeData }>,
  edges: Edge[]
): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];
  const start = nodes.filter((n) => n.data.nodeType === "START");
  const end = nodes.filter((n) => n.data.nodeType === "END");

  if (start.length !== 1) {
    errors.push("Workflow must have exactly one Start node.");
  }
  if (end.length < 1) {
    errors.push("Workflow must have at least one End node.");
  }

  const incoming = new Map<string, number>();
  const outgoing = new Map<string, number>();
  nodes.forEach((n) => {
    incoming.set(n.id, 0);
    outgoing.set(n.id, 0);
  });

  edges.forEach((e) => {
    incoming.set(e.target, (incoming.get(e.target) ?? 0) + 1);
    outgoing.set(e.source, (outgoing.get(e.source) ?? 0) + 1);

    if (!nodes.find((n) => n.id === e.source) || !nodes.find((n) => n.id === e.target)) {
      errors.push(`Broken edge ${e.id} detected.`);
    }
  });

  start.forEach((n) => {
    if ((incoming.get(n.id) ?? 0) > 0) {
      errors.push("Start node cannot have incoming edges.");
    }
  });

  end.forEach((n) => {
    if ((outgoing.get(n.id) ?? 0) > 0) {
      errors.push("End node cannot have outgoing edges.");
    }
  });

  nodes.forEach((n) => {
    if ((incoming.get(n.id) ?? 0) === 0 && (outgoing.get(n.id) ?? 0) === 0) {
      warnings.push(`Node '${n.data.label}' is disconnected.`);
    }

    const config = n.data.config as Record<string, unknown>;
    if (n.data.nodeType === "START" && !String(config.title ?? "").trim()) {
      errors.push(`Start node '${n.data.label}' is missing title.`);
    }
    if (n.data.nodeType === "TASK") {
      if (!String(config.title ?? "").trim()) {
        errors.push(`Task node '${n.data.label}' is missing title.`);
      }
      if (!String(config.description ?? "").trim()) {
        errors.push(`Task node '${n.data.label}' is missing description.`);
      }
      if (!String(config.assignee ?? "").trim()) {
        errors.push(`Task node '${n.data.label}' is missing assignee.`);
      }
      if (!String(config.dueDate ?? "").trim()) {
        errors.push(`Task node '${n.data.label}' is missing dueDate.`);
      }
    }
    if (n.data.nodeType === "APPROVAL") {
      if (!String(config.title ?? "").trim()) {
        errors.push(`Approval node '${n.data.label}' is missing title.`);
      }
      if (!String(config.approverRole ?? "").trim()) {
        errors.push(`Approval node '${n.data.label}' is missing approverRole.`);
      }
      const threshold = Number(config.autoApproveThreshold);
      if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100) {
        errors.push(`Approval node '${n.data.label}' has invalid autoApproveThreshold.`);
      }
    }
    if (n.data.nodeType === "AUTOMATED") {
      if (!String(config.title ?? "").trim()) {
        errors.push(`Automated node '${n.data.label}' is missing title.`);
      }
      if (!String(config.actionKey ?? "").trim()) {
        errors.push(`Automated node '${n.data.label}' is missing actionKey.`);
      }
      if (!config.parameters || typeof config.parameters !== "object") {
        errors.push(`Automated node '${n.data.label}' is missing parameters.`);
      }
    }
    if (n.data.nodeType === "END" && !String(config.endMessage ?? "").trim()) {
      errors.push(`End node '${n.data.label}' is missing endMessage.`);
    }
  });

  if (hasCycle(nodes.map((n) => n.id), edges)) {
    errors.push("Cycle detected in workflow graph.");
  }

  return { isValid: errors.length === 0, errors, warnings };
};
