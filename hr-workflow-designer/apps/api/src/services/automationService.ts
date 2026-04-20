import { automationRepository } from "../repositories/automationRepository.js";

export const automationService = {
  listAutomations: async () => {
    const actions = await automationRepository.listActive();
    return actions.map((action) => ({
      id: action.id,
      key: action.key,
      name: action.name,
      description: action.description,
      parameterSchema: action.parameterSchema,
      isActive: action.isActive
    }));
  }
};