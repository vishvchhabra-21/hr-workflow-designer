import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useWorkflowStore } from "../store/workflowStore";
import { toWorkflowPayload } from "../utils/reactFlowMapper";
import { workflowsApi } from "../services/workflowsApi";
import type { Node } from "@xyflow/react";
import type { WorkflowNodeData } from "../store/workflowStore";

export const useWorkflowEditor = () => {
  const navigate = useNavigate();
  const metadata = useWorkflowStore((s) => s.metadata);
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const setMetadata = useWorkflowStore((s) => s.setMetadata);
  const setGraph = useWorkflowStore((s) => s.setGraph);
  const setUnsavedChanges = useWorkflowStore((s) => s.setUnsavedChanges);

  const loadWorkflow = async (id: string) => {
    const workflow = await workflowsApi.getById(id);
    const mappedNodes: Node<WorkflowNodeData>[] = workflow.nodes.map((node) => ({
      id: node.id,
      type: node.type.toLowerCase(),
      position: node.position,
      data: {
        nodeType: node.type,
        label: node.label,
        config: node.config
      }
    }));

    setMetadata({
      id: workflow.id,
      name: workflow.name,
      description: workflow.description ?? "",
      status: workflow.status
    });
    setGraph(mappedNodes, workflow.edges);
  };

  const saveWorkflow = async () => {
    const payload = toWorkflowPayload(metadata, nodes, edges);
    if (metadata.id) {
      const updated = await workflowsApi.update(metadata.id, payload);
      setMetadata({
        id: updated.id,
        name: updated.name,
        description: updated.description ?? "",
        status: updated.status
      });
      setUnsavedChanges(false);
      toast.success("Workflow updated.");
      return;
    }

    const created = await workflowsApi.create(payload);
    setMetadata({
      id: created.id,
      name: created.name,
      description: created.description ?? "",
      status: created.status
    });
    setUnsavedChanges(false);
    toast.success("Workflow created.");
    navigate(`/workflows/${created.id}`, { replace: true });
  };

  return { loadWorkflow, saveWorkflow };
};