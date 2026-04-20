import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../common/Button";
import Input from "../../common/Input";

const schema = z.object({
  endMessage: z.string().min(1),
  summaryFlag: z.boolean()
});

type FormData = z.infer<typeof schema>;

type Props = {
  initial: { label: string; config: { endMessage: string; summaryFlag: boolean } };
  onSubmit: (label: string, config: FormData) => void;
};

export default function EndNodeForm({ initial, onSubmit }: Props) {
  const defaults = useMemo<FormData>(
    () => ({ endMessage: initial.config.endMessage || "", summaryFlag: Boolean(initial.config.summaryFlag) }),
    [initial]
  );

  const form = useForm<FormData>({ resolver: zodResolver(schema), values: defaults });

  return (
    <form
      className="space-y-3"
      onSubmit={form.handleSubmit((values) => onSubmit(initial.label || "End", values))}
    >
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">End Message</label>
        <Input {...form.register("endMessage")} />
      </div>
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input type="checkbox" {...form.register("summaryFlag")} /> Include summary
      </label>
      <Button type="submit" className="w-full">Save Node</Button>
    </form>
  );
}