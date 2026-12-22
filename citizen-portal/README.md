# SocioSolve citizen portal

The Next.js 16 and React 19 portal supports submitting and tracking civic reports. Use Node.js 24 and npm 11. The default API is `http://localhost:8000/api/v1`. Set `NEXT_PUBLIC_API_URL` in `.env.local` for a different endpoint. Never put a secret in a browser variable.

Run `npm ci` and `npm run dev`, then open [the portal](http://localhost:3000). The build downloads Google Fonts using Next.js. Allow access during the build or supply a trusted local font configuration.

Run `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm audit` before releasing. See the [repository guide](../README.md) for service configuration.
