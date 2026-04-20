import { useWorkflowStore } from "../../store/workflowStore";

export default function SimulationDrawer() {
  const simulation = useWorkflowStore((s) => s.simulation);

  return (
    <div className="h-full overflow-y-auto rounded-lg border border-slate-300 bg-white p-3">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">Simulation Log</h3>
      {!simulation ? (
        <p className="text-sm text-slate-500">Run a simulation to view step-by-step timeline.</p>
      ) : (
        <div className="space-y-2">
          {simulation.steps.map((step) => (
            <div key={`${step.nodeId}-${step.stepOrder}`} className="rounded border border-slate-200 p-2">
              <div className="text-xs font-semibold text-slate-600">
                Step {step.stepOrder} - {step.nodeType} - {step.status}
              </div>
              <div className="text-sm text-slate-800">{step.message}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}