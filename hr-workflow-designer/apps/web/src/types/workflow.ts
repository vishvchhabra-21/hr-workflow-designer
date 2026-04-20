import type { WorkflowEdgeDto, WorkflowNodeDto } from "./node";

export type WorkflowStatus = "DRAFT" | "ACTIVE" | "ARCHIVED";

export type WorkflowSummary = {
  id: string;
  name: string;
  description?: string | null;
  status: WorkflowStatus;
  version: number;
  createdAt: string;
  updatedAt: string;
};

export type WorkflowDetail = WorkflowSummary & {
  nodes: WorkflowNodeDto[];
  edges: WorkflowEdgeDto[];
};

export type WorkflowPayload = {
  name: string;
  description?: string;
  status: WorkflowStatus;
  nodes: WorkflowNodeDto[];
  edges: WorkflowEdgeDto[];
};

export type WorkflowListResponse = {
  items: WorkflowSummary[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};