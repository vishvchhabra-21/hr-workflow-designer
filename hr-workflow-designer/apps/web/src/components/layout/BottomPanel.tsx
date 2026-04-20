import SimulationDrawer from "../simulation/SimulationDrawer";
import { useWorkflowStore } from "../../store/workflowStore";

export default function BottomPanel() {
  const validation = useWorkflowStore((s) => s.validation);

  return (
    <div className="grid h-full grid-cols-1 gap-2 md:grid-cols-[1fr_2fr]">
      <div className="rounded-lg border border-slate-300 bg-white p-3">
        <h3 className="mb-2 text-sm font-semibold text-slate-800">Validation</h3>
        {!validation ? (
          <p className="text-sm text-slate-500">Run validation to see graph checks.</p>
        ) : (
          <div className="space-y-2">
            {validation.errors.map((error) => (
              <p key={error} className="rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>
            ))}
            {validation.warnings.map((warning) => (
              <p key={warning} className="rounded bg-amber-50 p-2 text-sm text-amber-700">{warning}</p>
            ))}
            {validation.isValid && validation.warnings.length === 0 && (
              <p className="rounded bg-emerald-50 p-2 text-sm text-emerald-700">All checks passed.</p>
            )}
          </div>
        )}
      </div>
      <SimulationDrawer />
    </div>
  );
}