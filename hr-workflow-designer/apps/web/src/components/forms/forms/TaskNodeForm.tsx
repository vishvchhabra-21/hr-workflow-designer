import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../common/Button";
import Input from "../../common/Input";
import KeyValueFieldArray from "../fields/KeyValueFieldArray";

const schema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  assignee: z.string().min(1),
  dueDate: z.string().min(1)
});

type FormData = z.infer<typeof schema>;

type Props = {
  initial: {
    label: string;
    config: {
      title: string;
      description: string;
      assignee: string;
      dueDate: string;
      customFields?: Record<string, string | number | boolean>;
    };
  };
  onSubmit: (
    label: string,
    config: {
      title: string;
      description: string;
      assignee: string;
      dueDate: string;
      customFields: Record<string, string | number | boolean>;
    }
  ) => void;
};

export default function TaskNodeForm({ initial, onSubmit }: Props) {
  const [customFields, setCustomFields] = useState<Record<string, string | number | boolean>>(
    initial.config.customFields ?? {}
  );

  const defaults = useMemo<FormData>(
    () => ({
      title: initial.config.title || initial.label,
      description: initial.config.description || "",
      assignee: initial.config.assignee || "",
      dueDate: initial.config.dueDate || ""
    }),
    [initial]
  );

  const form = useForm<FormData>({ resolver: zodResolver(schema), values: defaults });

  return (
    <form
      className="space-y-3"
      onSubmit={form.handleSubmit((values) => onSubmit(values.title, { ...values, customFields }))}
    >
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Title</label>
        <Input {...form.register("title")} />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Description</label>
        <Input {...form.register("description")} />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Assignee</label>
        <Input {...form.register("assignee")} />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Due Date</label>
        <Input type="date" {...form.register("dueDate")} />
      </div>
      <div>
        <p className="mb-1 text-xs font-semibold text-slate-600">Custom Fields</p>
        <KeyValueFieldArray value={customFields} onChange={setCustomFields} />
      </div>
      <Button type="submit" className="w-full">Save Node</Button>
    </form>
  );
}