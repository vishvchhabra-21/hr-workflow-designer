import type { Prisma, WorkflowStatus } from "@prisma/client";
import { prisma } from "../config/prisma.js";

type GraphPayload = {
  nodes: Array<{
    id: string;
    type: Prisma.WorkflowNodeCreateManyInput["type"];
    label: string;
    position: { x: number; y: number };
    config: Prisma.InputJsonValue;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
    label?: string;
  }>;
};

export const workflowRepository = {
  list: async (params: { search?: string; status?: WorkflowStatus; skip: number; take: number }) => {
    const where: Prisma.WorkflowWhereInput = {
      ...(params.search
        ? {
            name: {
              contains: params.search,
              mode: "insensitive"
            }
          }
        : {}),
      ...(params.status ? { status: params.status } : {})
    };

    const [items, total] = await prisma.$transaction([
      prisma.workflow.findMany({
        where,
        orderBy: { updatedAt: "desc" },
        skip: params.skip,
        take: params.take
      }),
      prisma.workflow.count({ where })
    ]);

    return { items, total };
  },

  findById: async (id: string) => {
    return prisma.workflow.findUnique({
      where: { id },
      include: {
        nodes: true,
        edges: true
      }
    });
  },

  createWithGraph: async (data: {
    name: string;
    description?: string;
    status: WorkflowStatus;
    graph: GraphPayload;
  }) => {
    return prisma.$transaction(async (tx) => {
      const workflow = await tx.workflow.create({
        data: {
          name: data.name,
          description: data.description,
          status: data.status
        }
      });

      await tx.workflowNode.createMany({
        data: data.graph.nodes.map((node) => ({
          id: node.id,
          workflowId: workflow.id,
          type: node.type,
          label: node.label,
          positionX: node.position.x,
          positionY: node.position.y,
          config: node.config
        }))
      });

      await tx.workflowEdge.createMany({
        data: data.graph.edges.map((edge) => ({
          id: edge.id,
          workflowId: workflow.id,
          sourceNodeId: edge.source,
          targetNodeId: edge.target,
          label: edge.label
        }))
      });

      return tx.workflow.findUniqueOrThrow({
        where: { id: workflow.id },
        include: { nodes: true, edges: true }
      });
    });
  },

  updateWithGraph: async (
    id: string,
    data: {
      name: string;
      description?: string;
      status: WorkflowStatus;
      version?: number;
      graph: GraphPayload;
    }
  ) => {
    return prisma.$transaction(async (tx) => {
      const workflow = await tx.workflow.update({
        where: { id },
        data: {
          name: data.name,
          description: data.description,
          status: data.status,
          version: {
            increment: 1
          }
        }
      });

      await tx.workflowEdge.deleteMany({ where: { workflowId: id } });
      await tx.workflowNode.deleteMany({ where: { workflowId: id } });

      await tx.workflowNode.createMany({
        data: data.graph.nodes.map((node) => ({
          id: node.id,
          workflowId: workflow.id,
          type: node.type,
          label: node.label,
          positionX: node.position.x,
          positionY: node.position.y,
          config: node.config
        }))
      });

      await tx.workflowEdge.createMany({
        data: data.graph.edges.map((edge) => ({
          id: edge.id,
          workflowId: workflow.id,
          sourceNodeId: edge.source,
          targetNodeId: edge.target,
          label: edge.label
        }))
      });

      return tx.workflow.findUniqueOrThrow({
        where: { id: workflow.id },
        include: { nodes: true, edges: true }
      });
    });
  },

  delete: async (id: string) => {
    return prisma.workflow.delete({ where: { id } });
  }
};
