import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../common/Button";
import Input from "../../common/Input";
import KeyValueFieldArray from "../fields/KeyValueFieldArray";

const schema = z.object({
  title: z.string().min(1)
});

type FormData = z.infer<typeof schema>;

type Props = {
  initial: { label: string; config: { title: string; metadata?: Record<string, string | number | boolean> } };
  onSubmit: (label: string, config: { title: string; metadata: Record<string, string | number | boolean> }) => void;
};

export default function StartNodeForm({ initial, onSubmit }: Props) {
  const [metadata, setMetadata] = useState<Record<string, string | number | boolean>>(initial.config.metadata ?? {});
  const defaults = useMemo<FormData>(() => ({ title: initial.config.title || initial.label }), [initial]);

  const form = useForm<FormData>({ resolver: zodResolver(schema), values: defaults });

  return (
    <form
      className="space-y-3"
      onSubmit={form.handleSubmit((values) => onSubmit(values.title, { title: values.title, metadata }))}
    >
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Title</label>
        <Input {...form.register("title")} />
      </div>
      <div>
        <p className="mb-1 text-xs font-semibold text-slate-600">Metadata</p>
        <KeyValueFieldArray value={metadata} onChange={setMetadata} />
      </div>
      <Button type="submit" className="w-full">Save Node</Button>
    </form>
  );
}