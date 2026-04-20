import { toast } from "react-hot-toast";
import { useWorkflowStore } from "../store/workflowStore";
import { validateWorkflowGraph } from "../utils/graphValidation";

export const useWorkflowValidation = () => {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const setValidation = useWorkflowStore((s) => s.setValidation);

  const validate = () => {
    const result = validateWorkflowGraph(nodes, edges);
    setValidation(result);

    if (!result.isValid) {
      toast.error(`Validation failed with ${result.errors.length} error(s).`);
    } else if (result.warnings.length > 0) {
      toast.success("Validation passed with warnings.");
    } else {
      toast.success("Workflow validation passed.");
    }

    return result;
  };

  return { validate };
};