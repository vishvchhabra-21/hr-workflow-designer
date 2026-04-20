import NodeConfigPanel from "../forms/NodeConfigPanel";

export default function RightPanel() {
  return (
    <aside className="h-full overflow-y-auto border-l border-slate-200 bg-slate-50 p-3">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">Node Configuration</h3>
      <NodeConfigPanel />
    </aside>
  );
}