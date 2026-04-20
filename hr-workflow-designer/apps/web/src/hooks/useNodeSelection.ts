import { useMemo } from "react";
import { useWorkflowStore } from "../store/workflowStore";

export const useNodeSelection = () => {
  const nodes = useWorkflowStore((s) => s.nodes);
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId]
  );

  return { selectedNode };
};