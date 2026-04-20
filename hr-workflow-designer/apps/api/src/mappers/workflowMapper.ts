import type { WorkflowEdge, WorkflowNode, Workflow } from "@prisma/client";

type WorkflowWithGraph = Workflow & { nodes: WorkflowNode[]; edges: WorkflowEdge[] };

export const toWorkflowSummary = (workflow: Workflow) => ({
  id: workflow.id,
  name: workflow.name,
  description: workflow.description,
  status: workflow.status,
  version: workflow.version,
  createdAt: workflow.createdAt,
  updatedAt: workflow.updatedAt
});

export const toWorkflowDetail = (workflow: WorkflowWithGraph) => ({
  ...toWorkflowSummary(workflow),
  nodes: workflow.nodes.map((node) => ({
    id: node.id,
    type: node.type,
    label: node.label,
    position: {
      x: node.positionX,
      y: node.positionY
    },
    config: node.config as Record<string, unknown>
  })),
  edges: workflow.edges.map((edge) => ({
    id: edge.id,
    source: edge.sourceNodeId,
    target: edge.targetNodeId,
    label: edge.label ?? undefined
  }))
});