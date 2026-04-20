import { useEffect, useState } from "react";
import { useWorkflowStore } from "../../store/workflowStore";
import { useNodeSelection } from "../../hooks/useNodeSelection";
import StartNodeForm from "./forms/StartNodeForm";
import TaskNodeForm from "./forms/TaskNodeForm";
import ApprovalNodeForm from "./forms/ApprovalNodeForm";
import AutomatedNodeForm from "./forms/AutomatedNodeForm";
import EndNodeForm from "./forms/EndNodeForm";
import { automationsApi } from "../../services/automationsApi";
import type { AutomationAction } from "../../types/automation";
import type {
  ApprovalNodeConfig,
  AutomatedNodeConfig,
  EndNodeConfig,
  NodeConfig,
  StartNodeConfig,
  TaskNodeConfig
} from "../../types/node";

export default function NodeConfigPanel() {
  const { selectedNode } = useNodeSelection();
  const updateSelectedNodeConfig = useWorkflowStore((s) => s.updateSelectedNodeConfig);
  const [actions, setActions] = useState<AutomationAction[]>([]);

  useEffect(() => {
    void automationsApi.list().then(setActions).catch(() => setActions([]));
  }, []);

  if (!selectedNode) {
    return <p className="text-sm text-slate-500">Select a node to edit configuration.</p>;
  }

  const commonProps = {
    onSubmit: (label: string, config: NodeConfig) => updateSelectedNodeConfig(label, config)
  };

  switch (selectedNode.data.nodeType) {
    case "START":
      return (
        <StartNodeForm
          initial={{ label: selectedNode.data.label, config: selectedNode.data.config as StartNodeConfig }}
          {...commonProps}
        />
      );
    case "TASK":
      return (
        <TaskNodeForm
          initial={{ label: selectedNode.data.label, config: selectedNode.data.config as TaskNodeConfig }}
          {...commonProps}
        />
      );
    case "APPROVAL":
      return (
        <ApprovalNodeForm
          initial={{ label: selectedNode.data.label, config: selectedNode.data.config as ApprovalNodeConfig }}
          {...commonProps}
        />
      );
    case "AUTOMATED":
      return (
        <AutomatedNodeForm
          initial={{ label: selectedNode.data.label, config: selectedNode.data.config as AutomatedNodeConfig }}
          actions={actions}
          {...commonProps}
        />
      );
    case "END":
      return (
        <EndNodeForm
          initial={{ label: selectedNode.data.label, config: selectedNode.data.config as EndNodeConfig }}
          {...commonProps}
        />
      );
    default:
      return null;
  }
}
