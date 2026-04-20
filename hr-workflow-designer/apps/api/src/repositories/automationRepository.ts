import { prisma } from "../config/prisma.js";

export const automationRepository = {
  listActive: async () => {
    return prisma.automationAction.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" }
    });
  },

  findByKey: async (key: string) => {
    return prisma.automationAction.findUnique({ where: { key } });
  }
};