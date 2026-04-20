import { createBrowserRouter } from "react-router-dom";
import DashboardPage from "../../pages/DashboardPage";
import WorkflowDesignerPage from "../../pages/WorkflowDesignerPage";
import NotFoundPage from "../../pages/NotFoundPage";

export const router = createBrowserRouter([
  { path: "/", element: <DashboardPage /> },
  { path: "/workflows/new", element: <WorkflowDesignerPage /> },
  { path: "/workflows/:id", element: <WorkflowDesignerPage /> },
  { path: "*", element: <NotFoundPage /> }
]);