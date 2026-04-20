import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ReactFlowProvider } from "@xyflow/react";
import { toast } from "react-hot-toast";
import TopBar from "../components/layout/TopBar";
import Sidebar from "../components/layout/Sidebar";
import RightPanel from "../components/layout/RightPanel";
import BottomPanel from "../components/layout/BottomPanel";
import WorkflowCanvas from "../components/canvas/WorkflowCanvas";
import { useWorkflowEditor } from "../hooks/useWorkflowEditor";
import { useWorkflowStore } from "../store/workflowStore";
import { useWorkflowValidation } from "../hooks/useWorkflowValidation";
import { useSimulation } from "../hooks/useSimulation";
import { workflowsApi } from "../services/workflowsApi";

function DesignerLayout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loadWorkflow, saveWorkflow } = useWorkflowEditor();
  const { validate } = useWorkflowValidation();
  const { run } = useSimulation();
  const reset = useWorkflowStore((s) => s.reset);

  useEffect(() => {
    if (!id) {
      reset();
      return;
    }

    void loadWorkflow(id).catch(() => {
      toast.error("Failed to load workflow");
    });
  }, [id, loadWorkflow, reset]);

  const exportWorkflow = async () => {
    if (!id) {
      toast.error("Save workflow before exporting");
      return;
    }
    try {
      const exported = await workflowsApi.exportJson(id);
      const blob = new Blob([JSON.stringify(exported, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `workflow-${id}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Workflow exported");
    } catch {
      toast.error("Export failed");
    }
  };

  const importWorkflow = async (file: File) => {
    try {
      const text = await file.text();
      const payload = JSON.parse(text);
      const created = await workflowsApi.importJson(payload);
      toast.success("Workflow imported");
      navigate(`/workflows/${created.id}`, { replace: true });
      await loadWorkflow(created.id);
    } catch {
      toast.error("Import failed");
    }
  };

  return (
    <div className="flex h-screen flex-col bg-gradient-to-br from-slate-100 via-slate-100 to-blue-50">
      <TopBar
        onSave={() => void saveWorkflow().catch(() => toast.error("Save failed"))}
        onValidate={validate}
        onSimulate={() => void run()}
        onExport={() => void exportWorkflow()}
        onImport={(file) => void importWorkflow(file)}
      />

      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[250px_1fr_340px]">
        <Sidebar />
        <div className="min-h-0">
          <WorkflowCanvas />
        </div>
        <RightPanel />
      </div>

      <div className="h-64 border-t border-slate-200 bg-white/70 p-3 backdrop-blur">
        <BottomPanel />
      </div>

      <Link to="/" className="absolute left-4 top-4 rounded bg-white px-2 py-1 text-xs text-slate-600 shadow">
        Back
      </Link>
    </div>
  );
}

export default function WorkflowDesignerPage() {
  return (
    <ReactFlowProvider>
      <DesignerLayout />
    </ReactFlowProvider>
  );
}
