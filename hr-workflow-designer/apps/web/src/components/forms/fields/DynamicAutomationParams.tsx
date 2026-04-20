import Input from "../../common/Input";
import type { AutomationAction } from "../../../types/automation";

type Props = {
  action?: AutomationAction;
  values: Record<string, string | number | boolean>;
  onChange: (values: Record<string, string | number | boolean>) => void;
};

export default function DynamicAutomationParams({ action, values, onChange }: Props) {
  if (!action) {
    return <p className="text-xs text-slate-500">Select an automation action to configure parameters.</p>;
  }

  return (
    <div className="space-y-2">
      {action.parameterSchema.fields.map((field) => (
        <div key={field.key}>
          <label className="mb-1 block text-xs font-semibold text-slate-600">{field.label}</label>
          {field.type === "enum" ? (
            <select
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              value={String(values[field.key] ?? "")}
              onChange={(e) => onChange({ ...values, [field.key]: e.target.value })}
            >
              <option value="">Select</option>
              {(field.options ?? []).map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : field.type === "boolean" ? (
            <input
              type="checkbox"
              checked={Boolean(values[field.key])}
              onChange={(e) => onChange({ ...values, [field.key]: e.target.checked })}
            />
          ) : (
            <Input
              type={field.type === "number" ? "number" : "text"}
              value={String(values[field.key] ?? "")}
              onChange={(e) => onChange({
                ...values,
                [field.key]: field.type === "number" ? Number(e.target.value) : e.target.value
              })}
            />
          )}
        </div>
      ))}
    </div>
  );
}