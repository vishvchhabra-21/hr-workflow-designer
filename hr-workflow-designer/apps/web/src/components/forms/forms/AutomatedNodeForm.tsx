import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../common/Button";
import Input from "../../common/Input";
import DynamicAutomationParams from "../fields/DynamicAutomationParams";
import type { AutomationAction } from "../../../types/automation";

const schema = z.object({
  title: z.string().min(1),
  actionKey: z.string().min(1)
});

type FormData = z.infer<typeof schema>;

type Props = {
  initial: {
    label: string;
    config: {
      title: string;
      actionKey: string;
      parameters: Record<string, string | number | boolean>;
    };
  };
  actions: AutomationAction[];
  onSubmit: (
    label: string,
    config: {
      title: string;
      actionKey: string;
      parameters: Record<string, string | number | boolean>;
    }
  ) => void;
};

export default function AutomatedNodeForm({ initial, actions, onSubmit }: Props) {
  const defaults = useMemo<FormData>(
    () => ({
      title: initial.config.title || initial.label,
      actionKey: initial.config.actionKey || ""
    }),
    [initial]
  );

  const [parameters, setParameters] = useState<Record<string, string | number | boolean>>(
    initial.config.parameters ?? {}
  );

  const form = useForm<FormData>({ resolver: zodResolver(schema), values: defaults });
  const selectedAction = actions.find((a) => a.key === form.watch("actionKey"));

  return (
    <form
      className="space-y-3"
      onSubmit={form.handleSubmit((values) => onSubmit(values.title, { ...values, parameters }))}
    >
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Title</label>
        <Input {...form.register("title")} />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Action</label>
        <select
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
          {...form.register("actionKey")}
        >
          <option value="">Select action</option>
          {actions.map((action) => (
            <option key={action.id} value={action.key}>
              {action.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <p className="mb-1 text-xs font-semibold text-slate-600">Parameters</p>
        <DynamicAutomationParams action={selectedAction} values={parameters} onChange={setParameters} />
      </div>
      <Button type="submit" className="w-full">Save Node</Button>
    </form>
  );
}