import { api } from '../src/server/api'

// The same API routes the Cloudflare Worker serves, as a Vercel Edge function.
// The Edge runtime calls the default export with a fetch `Request`, so the whole
// handler is just Hono's own `fetch`.
export const config = { runtime: 'edge' }

export default async function handler(request: Request) {
  return api.fetch(request)
}
