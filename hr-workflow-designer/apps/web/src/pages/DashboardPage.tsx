import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import WorkflowList from "../components/workflow-list/WorkflowList";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { workflowsApi } from "../services/workflowsApi";
import type { WorkflowSummary } from "../types/workflow";

export default function DashboardPage() {
  const [workflows, setWorkflows] = useState<WorkflowSummary[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async (term?: string) => {
    setLoading(true);
    try {
      const data = await workflowsApi.list({ search: term || undefined, page: 1, limit: 50 });
      setWorkflows(data.items);
    } catch {
      toast.error("Failed to load workflows");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const remove = async (id: string) => {
    try {
      await workflowsApi.remove(id);
      toast.success("Workflow deleted");
      await load(search);
    } catch {
      toast.error("Failed to delete workflow");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">HR Workflow Designer</h1>
            <div className="ml-auto flex gap-2">
              <Input
                placeholder="Search workflow name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-64"
              />
              <Button variant="secondary" onClick={() => void load(search)}>
                Search
              </Button>
              <Link to="/workflows/new">
                <Button>Create New Workflow</Button>
              </Link>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="rounded-lg bg-white p-6 text-slate-500">Loading workflows...</div>
        ) : (
          <WorkflowList workflows={workflows} onDelete={(id) => void remove(id)} />
        )}
      </div>
    </div>
  );
}