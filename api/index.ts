import type { IncomingMessage, ServerResponse } from 'node:http'

import { api } from '../src/server/api'

// The same API routes the Cloudflare Worker serves, as a Node function on Vercel.
// `hono/vercel` (and @hono/vercel) only adapts Web-standard handlers, so this
// function bridges the Node request/response to a fetch `Request` here.
export const config = { runtime: 'nodejs' }

async function bodyOf(req: IncomingMessage) {
  if (req.method === 'GET' || req.method === 'HEAD') return undefined
  const chunks: Buffer[] = []
  for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  return chunks.length ? Buffer.concat(chunks) : undefined
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const headers = new Headers()
  for (const [key, value] of Object.entries(req.headers)) {
    if (value) headers.set(key, Array.isArray(value) ? value.join(', ') : value)
  }

  const url = new URL(req.url ?? '/', `https://${req.headers.host ?? 'localhost'}`)
  const request = new Request(url, { method: req.method ?? 'GET', headers, body: await bodyOf(req) })
  const response = await api.fetch(request)

  res.statusCode = response.status
  response.headers.forEach((value, key) => res.setHeader(key, value))
  res.end(Buffer.from(await response.arrayBuffer()))
}
