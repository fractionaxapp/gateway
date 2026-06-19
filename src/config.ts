export interface UpstreamConfig {
  appApiUrl: string;
  publicApiUrl: string;
}

export interface AppConfig {
  host: string;
  port: number;
  logLevel: string;
  upstreams: UpstreamConfig;
}

export function loadConfig(): AppConfig {
  return {
    host: process.env.HOST ?? '0.0.0.0',
    port: Number(process.env.PORT ?? 8080),
    logLevel: process.env.LOG_LEVEL ?? 'info',
    upstreams: {
      appApiUrl: process.env.APP_API_URL ?? 'http://localhost:3000',
      publicApiUrl: process.env.PUBLIC_API_URL ?? 'http://localhost:3000/v1',
    },
  };
}
