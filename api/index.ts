import { handle } from 'hono/vercel'

import { api } from '../src/server/api'

// The same API routes the Cloudflare Worker serves, as a Vercel Edge function.
// Hono's fetch handler is Web-standard, which is what the Edge runtime runs.
export const config = { runtime: 'edge' }

export default handle(api)
