import { api } from '../server/api'

// The Cloudflare Worker in front of the static site: the shared API routes
// (src/server/api.ts) plus the built assets for everything else.
type Env = { ASSETS: Fetcher }

api.all('*', (c) => (c.env as Env).ASSETS.fetch(c.req.raw))

export default api
