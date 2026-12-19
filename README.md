# Entromatica website

Documentation site for [Entromatica](https://github.com/DanielMeiborg/entromatica), built with [Docus](https://docus.dev) (Nuxt 4, Nuxt UI, Nuxt Content). Deployed on Vercel.

Requires Node.js 22.5 or newer (Nuxt Content uses the built-in `node:sqlite`).

## Setup

```bash
yarn install
```

## Development

```bash
yarn dev
```

## Build

```bash
yarn build      # server build (what Vercel runs)
yarn generate   # fully static build in .output/public
```

Pages live in `content/` (Markdown with MDC components, see the [Docus docs](https://docus.dev)); site settings are in `app/app.config.ts`.
