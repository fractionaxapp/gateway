import type { FastifyInstance } from 'fastify';

export async function gatewayRoutes(app: FastifyInstance): Promise<void> {
  // Liveness for the edge itself.
  app.get('/health', async () => ({ status: 'ok' }));

  // Discovery: the upstreams this gateway fronts. Proxy routes are added per
  // upstream as services come online (e.g. via @fastify/http-proxy).
  app.get('/status', async () => ({
    gateway: 'ok',
    upstreams: app.upstreams,
  }));
}
