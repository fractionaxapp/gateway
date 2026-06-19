import Fastify, { type FastifyInstance } from 'fastify';
import { type UpstreamConfig } from './config.js';
import { gatewayRoutes } from './routes/gateway.js';

export interface BuildOptions {
  logLevel?: string;
  upstreams: UpstreamConfig;
}

/**
 * Builds the edge gateway. The gateway is the single public entry point that
 * fronts the internal services; proxy routes to each upstream are registered as
 * services come online.
 */
export function buildApp({ logLevel, upstreams }: BuildOptions): FastifyInstance {
  const app = Fastify({ logger: logLevel ? { level: logLevel } : true });
  app.decorate('upstreams', upstreams);
  app.register(gatewayRoutes);
  return app;
}

declare module 'fastify' {
  interface FastifyInstance {
    upstreams: UpstreamConfig;
  }
}
