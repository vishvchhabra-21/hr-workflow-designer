import { prisma } from "../config/prisma.js";

export const edgeRepository = {
  listByWorkflowId: async (workflowId: string) => {
    return prisma.workflowEdge.findMany({
      where: { workflowId },
      orderBy: { createdAt: "asc" }
    });
  }
};