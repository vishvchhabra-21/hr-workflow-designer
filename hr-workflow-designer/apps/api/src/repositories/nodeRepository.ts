import { prisma } from "../config/prisma.js";

export const nodeRepository = {
  listByWorkflowId: async (workflowId: string) => {
    return prisma.workflowNode.findMany({
      where: { workflowId },
      orderBy: { createdAt: "asc" }
    });
  }
};