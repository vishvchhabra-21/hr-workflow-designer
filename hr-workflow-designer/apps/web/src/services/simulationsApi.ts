import { httpClient } from "./httpClient";
import type { ApiSuccess } from "../types/api";
import type { SimulationResult } from "../types/simulation";
import type { WorkflowEdgeDto, WorkflowNodeDto } from "../types/node";

export const simulationsApi = {
  async runByWorkflowId(workflowId: string) {
    const response = await httpClient.post<ApiSuccess<SimulationResult>>("/simulations/run", { workflowId });
    return response.data.data;
  },

  async runBySnapshot(snapshot: { name?: string; nodes: WorkflowNodeDto[]; edges: WorkflowEdgeDto[] }) {
    const response = await httpClient.post<ApiSuccess<SimulationResult>>("/simulations/run", {
      workflowSnapshot: snapshot
    });
    return response.data.data;
  }
};