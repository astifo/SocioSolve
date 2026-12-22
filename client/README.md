# SocioSolve institutional portal

This Next.js 16 and React 19 client serves government, university, industry and administrative users. Routes live under `src/app`, with shared components, hooks and API access under `src/components`, `src/hooks` and `src/lib`.

Use Node.js 24 and npm 11. Set `NEXT_PUBLIC_API_BASE_URL` in `.env.local` if the API differs from `http://localhost:8000/api/v1`. Public variables are visible to browsers. Keep credentials out of them.

```sh
npm ci
npm run dev -- -p 3001
```

For verification run `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm audit`. The role and organization checks are enforced by the API. See the [repository guide](../README.md) for the supporting services.
