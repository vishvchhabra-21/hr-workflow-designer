import { httpClient } from "./httpClient";
import type { ApiSuccess } from "../types/api";
import type { WorkflowDetail, WorkflowListResponse, WorkflowPayload } from "../types/workflow";

export const workflowsApi = {
  async list(params?: { search?: string; status?: string; page?: number; limit?: number }) {
    const response = await httpClient.get<ApiSuccess<WorkflowListResponse>>("/workflows", { params });
    return response.data.data;
  },

  async getById(id: string) {
    const response = await httpClient.get<ApiSuccess<WorkflowDetail>>(`/workflows/${id}`);
    return response.data.data;
  },

  async create(payload: WorkflowPayload) {
    const response = await httpClient.post<ApiSuccess<WorkflowDetail>>("/workflows", payload);
    return response.data.data;
  },

  async update(id: string, payload: WorkflowPayload) {
    const response = await httpClient.put<ApiSuccess<WorkflowDetail>>(`/workflows/${id}`, payload);
    return response.data.data;
  },

  async remove(id: string) {
    await httpClient.delete(`/workflows/${id}`);
  },

  async exportJson(id: string) {
    const response = await httpClient.get<ApiSuccess<unknown>>(`/workflows/${id}/export`);
    return response.data.data;
  },

  async importJson(payload: unknown) {
    const response = await httpClient.post<ApiSuccess<WorkflowDetail>>("/workflows/import", payload);
    return response.data.data;
  }
};