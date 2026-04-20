import WorkflowListItem from "./WorkflowListItem";
import type { WorkflowSummary } from "../../types/workflow";

type Props = {
  workflows: WorkflowSummary[];
  onDelete: (id: string) => void;
};

export default function WorkflowList({ workflows, onDelete }: Props) {
  if (workflows.length === 0) {
    return <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">No workflows found.</div>;
  }

  return (
    <div className="space-y-3">
      {workflows.map((workflow) => (
        <WorkflowListItem key={workflow.id} workflow={workflow} onDelete={onDelete} />
      ))}
    </div>
  );
}