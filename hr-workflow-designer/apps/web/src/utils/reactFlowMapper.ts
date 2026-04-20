import type { Edge, Node } from "@xyflow/react";
import type { WorkflowNodeData } from "../store/workflowStore";
import type { WorkflowPayload } from "../types/workflow";

export const toWorkflowPayload = (
  metadata: { name: string; description?: string; status: "DRAFT" | "ACTIVE" | "ARCHIVED" },
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): WorkflowPayload => ({
  name: metadata.name,
  description: metadata.description,
  status: metadata.status,
  nodes: nodes.map((node) => ({
    id: node.id,
    type: node.data.nodeType,
    label: node.data.label,
    position: node.position,
    config: node.data.config
  })),
  edges: edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    label: typeof edge.label === "string" ? edge.label : undefined
  }))
});
