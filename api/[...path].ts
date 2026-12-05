// Catch-all so /api/* sub-paths reach the Hono handler (api/index.ts only
// answers /api and /api/). Same routes the Cloudflare Worker serves.
export { default, config } from './index'
