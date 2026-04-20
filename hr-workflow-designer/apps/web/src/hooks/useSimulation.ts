import { toast } from "react-hot-toast";
import { simulationsApi } from "../services/simulationsApi";
import { useWorkflowStore } from "../store/workflowStore";
import { toWorkflowPayload } from "../utils/reactFlowMapper";
import { useWorkflowValidation } from "./useWorkflowValidation";

export const useSimulation = () => {
  const metadata = useWorkflowStore((s) => s.metadata);
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const setSimulation = useWorkflowStore((s) => s.setSimulation);
  const { validate } = useWorkflowValidation();

  const run = async () => {
    const result = validate();
    if (!result.isValid) {
      return;
    }

    try {
      if (metadata.id) {
        const simulation = await simulationsApi.runByWorkflowId(metadata.id);
        setSimulation(simulation);
      } else {
        const payload = toWorkflowPayload(metadata, nodes, edges);
        const simulation = await simulationsApi.runBySnapshot({
          name: payload.name,
          nodes: payload.nodes,
          edges: payload.edges
        });
        setSimulation(simulation);
      }
      toast.success("Simulation finished.");
    } catch {
      toast.error("Simulation failed.");
    }
  };

  return { run };
};