import { httpClient } from "./httpClient";
import type { ApiSuccess } from "../types/api";
import type { AutomationAction } from "../types/automation";

export const automationsApi = {
  async list() {
    const response = await httpClient.get<ApiSuccess<AutomationAction[]>>("/automations");
    return response.data.data;
  }
};