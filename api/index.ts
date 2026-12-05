import { handle } from 'hono/vercel'

import { api } from '../src/server/api'

// The same API routes the Cloudflare Worker serves, as a Vercel function.
export const config = { runtime: 'nodejs' }

export default handle(api)
