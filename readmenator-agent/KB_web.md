# Subsystem: web

## web/playwright.config.ts
- Layer: infrastructure
- Language: ts

## web/vite.config.ts
- Layer: infrastructure
- Language: ts
- Depends on: `web/src/lib/config.ts`
