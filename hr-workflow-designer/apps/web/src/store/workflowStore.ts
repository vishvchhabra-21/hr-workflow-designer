import { create } from "zustand";
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
  type XYPosition
} from "@xyflow/react";
import type { NodeConfig, NodeType } from "../types/node";
import type { SimulationResult } from "../types/simulation";
import type { ValidationResult } from "../utils/graphValidation";

type WorkflowMetadata = {
  id?: string;
  name: string;
  description?: string;
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
};

export type WorkflowNodeData = {
  nodeType: NodeType;
  label: string;
  config: NodeConfig;
};

type WorkflowState = {
  metadata: WorkflowMetadata;
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;
  validation: ValidationResult | null;
  simulation: SimulationResult | null;
  unsavedChanges: boolean;

  setMetadata: (metadata: Partial<WorkflowMetadata>) => void;
  setGraph: (nodes: Node<WorkflowNodeData>[], edges: Edge[]) => void;
  reset: () => void;

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  addNode: (nodeType: NodeType, position: XYPosition) => void;
  deleteSelectedNode: () => void;
  setSelectedNode: (nodeId: string | null) => void;
  updateSelectedNodeConfig: (label: string, config: NodeConfig) => void;

  setValidation: (validation: ValidationResult | null) => void;
  setSimulation: (simulation: SimulationResult | null) => void;
  setUnsavedChanges: (value: boolean) => void;
};

const defaultConfigByType = (nodeType: NodeType): NodeConfig => {
  switch (nodeType) {
    case "START":
      return { title: "Start", metadata: {} };
    case "TASK":
      return { title: "Task", description: "", assignee: "", dueDate: "", customFields: {} };
    case "APPROVAL":
      return { title: "Approval", approverRole: "Manager", autoApproveThreshold: 50 };
    case "AUTOMATED":
      return { title: "Automated Step", actionKey: "", parameters: {} };
    case "END":
      return { endMessage: "Workflow complete", summaryFlag: true };
  }
};

const labelByType = (nodeType: NodeType): string => {
  switch (nodeType) {
    case "START":
      return "Start";
    case "TASK":
      return "Task";
    case "APPROVAL":
      return "Approval";
    case "AUTOMATED":
      return "Automated";
    case "END":
      return "End";
  }
};

const initialState = {
  metadata: { name: "Untitled Workflow", description: "", status: "DRAFT" as const },
  nodes: [] as Node<WorkflowNodeData>[],
  edges: [] as Edge[],
  selectedNodeId: null,
  validation: null,
  simulation: null,
  unsavedChanges: false
};

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  ...initialState,

  setMetadata: (metadata) =>
    set((state) => ({ metadata: { ...state.metadata, ...metadata }, unsavedChanges: true })),

  setGraph: (nodes, edges) => set(() => ({ nodes, edges, unsavedChanges: false })),

  reset: () => set(() => initialState),

  onNodesChange: (changes) =>
    set((state) => ({
      nodes: applyNodeChanges(changes, state.nodes) as Node<WorkflowNodeData>[],
      unsavedChanges: true
    })),

  onEdgesChange: (changes) =>
    set((state) => ({
      edges: applyEdgeChanges(changes, state.edges),
      unsavedChanges: true
    })),

  onConnect: (connection) =>
    set((state) => ({
      edges: addEdge({ ...connection, id: `e-${Date.now()}` }, state.edges),
      unsavedChanges: true
    })),

  addNode: (nodeType, position) =>
    set((state) => {
      const id = `n-${Date.now()}`;
      const newNode: Node<WorkflowNodeData> = {
        id,
        type: nodeType.toLowerCase(),
        position,
        data: {
          nodeType,
          label: labelByType(nodeType),
          config: defaultConfigByType(nodeType)
        }
      };

      return {
        nodes: [...state.nodes, newNode],
        selectedNodeId: id,
        unsavedChanges: true
      };
    }),

  deleteSelectedNode: () =>
    set((state) => {
      if (!state.selectedNodeId) {
        return state;
      }
      return {
        nodes: state.nodes.filter((node) => node.id !== state.selectedNodeId),
        edges: state.edges.filter(
          (edge) => edge.source !== state.selectedNodeId && edge.target !== state.selectedNodeId
        ),
        selectedNodeId: null,
        unsavedChanges: true
      };
    }),

  setSelectedNode: (selectedNodeId) => set(() => ({ selectedNodeId })),

  updateSelectedNodeConfig: (label, config) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === state.selectedNodeId
          ? {
              ...node,
              data: {
                ...node.data,
                label,
                config
              }
            }
          : node
      ),
      unsavedChanges: true
    })),

  setValidation: (validation) => set(() => ({ validation })),
  setSimulation: (simulation) => set(() => ({ simulation })),
  setUnsavedChanges: (unsavedChanges) => set(() => ({ unsavedChanges }))
}));
