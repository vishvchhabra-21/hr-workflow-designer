import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../common/Button";
import Input from "../../common/Input";

const schema = z.object({
  title: z.string().min(1),
  approverRole: z.string().min(1),
  autoApproveThreshold: z.coerce.number().min(0).max(100)
});

type FormData = z.infer<typeof schema>;

type Props = {
  initial: { label: string; config: { title: string; approverRole: string; autoApproveThreshold: number } };
  onSubmit: (label: string, config: FormData) => void;
};

export default function ApprovalNodeForm({ initial, onSubmit }: Props) {
  const defaults = useMemo<FormData>(
    () => ({
      title: initial.config.title || initial.label,
      approverRole: initial.config.approverRole || "",
      autoApproveThreshold: Number(initial.config.autoApproveThreshold ?? 50)
    }),
    [initial]
  );

  const form = useForm<FormData>({ resolver: zodResolver(schema), values: defaults });

  return (
    <form className="space-y-3" onSubmit={form.handleSubmit((values) => onSubmit(values.title, values))}>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Title</label>
        <Input {...form.register("title")} />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Approver Role</label>
        <Input {...form.register("approverRole")} />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Auto Approve Threshold</label>
        <Input type="number" min={0} max={100} {...form.register("autoApproveThreshold")} />
      </div>
      <Button type="submit" className="w-full">Save Node</Button>
    </form>
  );
}