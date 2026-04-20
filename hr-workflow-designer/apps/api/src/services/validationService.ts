import { StatusCodes } from "http-status-codes";
import { validateGraph } from "../utils/graphValidation.js";
import { AppError } from "../utils/httpError.js";
import { automationRepository } from "../repositories/automationRepository.js";

type ValidationNode = {
  id: string;
  type: "START" | "TASK" | "APPROVAL" | "AUTOMATED" | "END";
  label: string;
  position: { x: number; y: number };
  config: Record<string, unknown>;
};

type ValidationEdge = {
  id: string;
  source: string;
  target: string;
  label?: string;
};

export const validationService = {
  validateWorkflowGraph: async (nodes: ValidationNode[], edges: ValidationEdge[]) => {
    const result = validateGraph(nodes, edges);

    const automatedNodes = nodes.filter((node) => node.type === "AUTOMATED");
    for (const node of automatedNodes) {
      const actionKey = String(node.config.actionKey ?? "");
      const action = await automationRepository.findByKey(actionKey);
      if (!action) {
        result.errors.push(`Automated node '${node.label}' references unknown action '${actionKey}'.`);
        continue;
      }

      const schema = action.parameterSchema as { fields?: Array<{ key: string; required?: boolean }> };
      const parameters = (node.config.parameters ?? {}) as Record<string, unknown>;

      for (const field of schema.fields ?? []) {
        if (field.required && (parameters[field.key] === undefined || parameters[field.key] === "")) {
          result.errors.push(
            `Automated node '${node.label}' is missing required automation parameter '${field.key}'.`
          );
        }
      }
    }

    if (!result.isValid || result.errors.length > 0) {
      throw new AppError(StatusCodes.BAD_REQUEST, "GRAPH_VALIDATION_ERROR", "Workflow validation failed", result);
    }

    return result;
  }
};
