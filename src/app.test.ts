import { describe, expect, it } from 'vitest';
import { buildApp } from './app.js';

const upstreams = { appApiUrl: 'http://app', publicApiUrl: 'http://public' };

describe('gateway', () => {
  it('reports health', async () => {
    const app = buildApp({ logLevel: 'silent', upstreams });
    const res = await app.inject({ method: 'GET', url: '/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ status: 'ok' });
    await app.close();
  });

  it('exposes the upstream registry', async () => {
    const app = buildApp({ logLevel: 'silent', upstreams });
    const res = await app.inject({ method: 'GET', url: '/status' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ gateway: 'ok', upstreams });
    await app.close();
  });
});
