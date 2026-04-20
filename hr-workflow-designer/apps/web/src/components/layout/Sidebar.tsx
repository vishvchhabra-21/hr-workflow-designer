import NodePalette from "../canvas/NodePalette";

export default function Sidebar() {
  return (
    <aside className="h-full overflow-y-auto border-r border-slate-200 bg-slate-50 p-3">
      <NodePalette />
      <p className="mt-3 text-xs text-slate-500">Drag node cards onto the canvas to build your workflow.</p>
    </aside>
  );
}