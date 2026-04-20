import type { NodeType } from "../../types/node";

const items: Array<{ type: NodeType; label: string; description: string }> = [
  { type: "START", label: "Start Node", description: "Entry point" },
  { type: "TASK", label: "Task Node", description: "Manual HR task" },
  { type: "APPROVAL", label: "Approval Node", description: "Manager/role approval" },
  { type: "AUTOMATED", label: "Automated Step", description: "Run automation action" },
  { type: "END", label: "End Node", description: "Workflow closure" }
];

export default function NodePalette() {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-slate-800">Node Library</h3>
      {items.map((item) => (
        <div
          key={item.type}
          className="cursor-grab rounded-md border border-slate-300 bg-white p-3 shadow-sm"
          draggable
          onDragStart={(event) => {
            event.dataTransfer.setData("application/reactflow", item.type);
            event.dataTransfer.effectAllowed = "move";
          }}
        >
          <div className="text-sm font-semibold text-slate-900">{item.label}</div>
          <div className="text-xs text-slate-500">{item.description}</div>
        </div>
      ))}
    </div>
  );
}