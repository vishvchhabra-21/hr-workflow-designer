export type GraphNode = {
  id: string;
  type: "START" | "TASK" | "APPROVAL" | "AUTOMATED" | "END";
  label: string;
  position: { x: number; y: number };
  config: Record<string, unknown>;
};

export type GraphEdge = {
  id: string;
  source: string;
  target: string;
  label?: string;
};

export const detectCycle = (nodes: GraphNode[], edges: GraphEdge[]): boolean => {
  const nodeIds = new Set(nodes.map((n) => n.id));
  const adjacency = new Map<string, string[]>();

  for (const nodeId of nodeIds) {
    adjacency.set(nodeId, []);
  }

  for (const edge of edges) {
    if (nodeIds.has(edge.source) && nodeIds.has(edge.target)) {
      adjacency.get(edge.source)?.push(edge.target);
    }
  }

  const visited = new Set<string>();
  const recursionStack = new Set<string>();

  const dfs = (nodeId: string): boolean => {
    if (recursionStack.has(nodeId)) {
      return true;
    }

    if (visited.has(nodeId)) {
      return false;
    }

    visited.add(nodeId);
    recursionStack.add(nodeId);

    const neighbours = adjacency.get(nodeId) ?? [];
    for (const neighbour of neighbours) {
      if (dfs(neighbour)) {
        return true;
      }
    }

    recursionStack.delete(nodeId);
    return false;
  };

  for (const nodeId of nodeIds) {
    if (!visited.has(nodeId) && dfs(nodeId)) {
      return true;
    }
  }

  return false;
};