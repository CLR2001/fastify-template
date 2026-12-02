import Fastify, { type FastifyInstance } from "fastify";

export const buildApp = (): FastifyInstance => {
  const app = Fastify({
    logger: true,
  });

  app.get("/health", async () => {
    return { status: "ok" };
  });

  app.route({
    method: ["GET", "HEAD"],
    url: "/health",
    handler: async () => {
      return { status: "ok" };
    },
  });

  return app;
};
