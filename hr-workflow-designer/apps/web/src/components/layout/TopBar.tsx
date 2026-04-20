import { ChangeEvent } from "react";
import { useWorkflowStore } from "../../store/workflowStore";
import Button from "../common/Button";
import Badge from "../common/Badge";

type Props = {
  onSave: () => void;
  onValidate: () => void;
  onSimulate: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
};

export default function TopBar({ onSave, onValidate, onSimulate, onExport, onImport }: Props) {
  const metadata = useWorkflowStore((s) => s.metadata);
  const setMetadata = useWorkflowStore((s) => s.setMetadata);
  const unsaved = useWorkflowStore((s) => s.unsavedChanges);

  const handleImport = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImport(file);
      event.target.value = "";
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-4 py-3">
      <input
        value={metadata.name}
        onChange={(e) => setMetadata({ name: e.target.value })}
        className="min-w-64 rounded-md border border-slate-300 px-3 py-2 text-sm"
      />
      <input
        value={metadata.description ?? ""}
        onChange={(e) => setMetadata({ description: e.target.value })}
        placeholder="Description"
        className="min-w-72 rounded-md border border-slate-300 px-3 py-2 text-sm"
      />
      <select
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
        value={metadata.status}
        onChange={(e) => setMetadata({ status: e.target.value as "DRAFT" | "ACTIVE" | "ARCHIVED" })}
      >
        <option value="DRAFT">Draft</option>
        <option value="ACTIVE">Active</option>
        <option value="ARCHIVED">Archived</option>
      </select>
      <div className="ml-auto flex flex-wrap gap-2">
        <Badge value={metadata.status} tone={metadata.status === "ACTIVE" ? "green" : metadata.status === "DRAFT" ? "yellow" : "gray"} />
        <Badge value={unsaved ? "UNSAVED" : "SAVED"} tone={unsaved ? "red" : "green"} />
        <Button variant="secondary" onClick={onValidate}>Validate</Button>
        <Button variant="secondary" onClick={onSimulate}>Simulate</Button>
        <Button variant="secondary" onClick={onExport}>Export</Button>
        <label className="cursor-pointer rounded-md bg-slate-200 px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-300">
          Import
          <input type="file" accept="application/json" className="hidden" onChange={handleImport} />
        </label>
        <Button onClick={onSave}>{unsaved ? "Save*" : "Save"}</Button>
      </div>
    </div>
  );
}
