import type { IncomingMessage, ServerResponse } from 'node:http'

// The same API routes the Cloudflare Worker serves, as a Vercel function.
// The app is loaded per request, and the handler accepts either the Edge
// runtime's fetch `Request` or a Node `req`/`res` pair.
export const config = { runtime: 'edge' }

async function bodyOf(req: IncomingMessage) {
  if (req.method === 'GET' || req.method === 'HEAD') return undefined
  const chunks: Buffer[] = []
  for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  return chunks.length ? Buffer.concat(chunks) : undefined
}

export default async function handler(req: Request | IncomingMessage, res?: ServerResponse) {
  try {
    const { api } = await import('../src/server/api')

    if (!res) return await api.fetch(req as Request)

    const node = req as IncomingMessage
    const headers = new Headers()
    for (const [key, value] of Object.entries(node.headers)) {
      if (value) headers.set(key, Array.isArray(value) ? value.join(', ') : value)
    }
    const url = new URL(node.url ?? '/', `https://${node.headers.host ?? 'localhost'}`)
    const request = new Request(url, { method: node.method ?? 'GET', headers, body: await bodyOf(node) })
    const response = await api.fetch(request)

    res.statusCode = response.status
    response.headers.forEach((value, key) => res.setHeader(key, value))
    res.end(Buffer.from(await response.arrayBuffer()))
  } catch (error) {
    const e = error as Error
    const message = `api failed: ${e?.message}\n${e?.stack}`
    if (res) {
      res.statusCode = 500
      res.setHeader('content-type', 'text/plain')
      res.end(message)
      return
    }
    return new Response(message, { status: 500, headers: { 'content-type': 'text/plain' } })
  }
}
