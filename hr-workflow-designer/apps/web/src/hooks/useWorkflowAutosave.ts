import { useEffect } from "react";
import { useWorkflowStore } from "../store/workflowStore";

export const useWorkflowAutosave = (saveFn: () => Promise<void>, enabled = false) => {
  const unsavedChanges = useWorkflowStore((s) => s.unsavedChanges);

  useEffect(() => {
    if (!enabled || !unsavedChanges) {
      return;
    }

    const timer = window.setTimeout(() => {
      void saveFn();
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [enabled, saveFn, unsavedChanges]);
};