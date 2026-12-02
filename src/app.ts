import Fastify, { type FastifyInstance } from "fastify";

export const buildApp = (): FastifyInstance => {
  const app = Fastify({
    logger: true,
  });

  app.route({
    method: ["GET", "HEAD"],
    url: "/",
    handler: async () => {
      return {
        ok: true,
        message: "API is running",
      };
    },
  });

  app.route({
    method: ["GET", "HEAD"],
    url: "/health",
    handler: async () => {
      return { status: "ok" };
    },
  });

  app.get("/ping", async (request, reply) => {
    return "pong\n";
  });

  return app;
};
