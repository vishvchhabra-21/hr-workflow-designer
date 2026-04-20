import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { prisma } from "./config/prisma.js";

const app = createApp();

const bootstrap = async (): Promise<void> => {
  try {
    await prisma.$connect();

    app.listen(env.PORT, () => {
      logger.info(`API server listening on port ${env.PORT}`);
    });
  } catch (error: unknown) {
    logger.error("Failed to start API server", error);
    process.exit(1);
  }
};

bootstrap();