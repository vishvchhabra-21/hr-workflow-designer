import { Handle, Position } from "@xyflow/react";
import type { WorkflowNodeData } from "../../store/workflowStore";
import { NODE_COLORS } from "../../utils/constants";

type Props = {
  data: WorkflowNodeData;
  hideTarget?: boolean;
  hideSource?: boolean;
};

export default function NodeShell({ data, hideSource, hideTarget }: Props) {
  return (
    <div className="min-w-40 rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm">
      {!hideTarget && <Handle type="target" position={Position.Left} />}
      <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: NODE_COLORS[data.nodeType] }}>
        {data.nodeType}
      </div>
      <div className="mt-1 text-sm font-semibold text-slate-900">{data.label}</div>
      {!hideSource && <Handle type="source" position={Position.Right} />}
    </div>
  );
}