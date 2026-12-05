import { handle } from 'hono/vercel'

import { api } from '../src/server/api'

// The same API routes the Cloudflare Worker serves, as a Vercel function. Every
// /api/* request reaches this function; the SPA falls back to index.html
// through the rewrite in vercel.json.
export const config = { runtime: 'nodejs' }

export default handle(api)
