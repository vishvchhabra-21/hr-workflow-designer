import { Link } from "react-router-dom";
import Badge from "../common/Badge";
import Button from "../common/Button";
import type { WorkflowSummary } from "../../types/workflow";

type Props = {
  workflow: WorkflowSummary;
  onDelete: (id: string) => void;
};

const statusTone: Record<WorkflowSummary["status"], "gray" | "green" | "yellow" | "red"> = {
  DRAFT: "yellow",
  ACTIVE: "green",
  ARCHIVED: "gray"
};

export default function WorkflowListItem({ workflow, onDelete }: Props) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-900">{workflow.name}</h3>
          <p className="text-sm text-slate-500">{workflow.description || "No description"}</p>
        </div>
        <Badge value={workflow.status} tone={statusTone[workflow.status]} />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-slate-500">Updated: {new Date(workflow.updatedAt).toLocaleString()}</span>
        <div className="flex gap-2">
          <Link to={`/workflows/${workflow.id}`}>
            <Button variant="secondary">Open</Button>
          </Link>
          <Button variant="danger" onClick={() => onDelete(workflow.id)}>
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}