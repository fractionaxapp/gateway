# @fractionax/gateway

FractionAX edge API gateway — [Fastify](https://fastify.dev) + TypeScript.

> **This repo is a submodule** of the [`fractionaxapp`](https://github.com/fractionaxapp/fractionaxapp)
> meta-monorepo and is developed from there.

The single public entry point that fronts the internal services. Exposes
`/health` and `/status` (upstream registry); proxy routes to each upstream are
added as services come online.

## Develop (from the meta-repo root)

```bash
moon run gateway:dev         # tsx watch
moon run gateway:build       # tsc build
moon run gateway:test        # vitest
moon run gateway:lint        # eslint
moon run gateway:typecheck   # tsc --noEmit
```
