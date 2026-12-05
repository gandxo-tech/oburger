import type { IncomingMessage } from 'node:http'

// The same API routes the Cloudflare Worker serves, as a Vercel function.
// The handler is a fetch-style entry point: it normalises whatever Vercel passes
// in (a fetch `Request` or a Node `IncomingMessage`) and returns a `Response`.
export const config = { runtime: 'edge' }

const isFetchRequest = (value: unknown): value is Request =>
  typeof (value as Request)?.arrayBuffer === 'function' && typeof (value as Request)?.headers?.get === 'function'

async function toRequest(node: IncomingMessage) {
  const headers = new Headers()
  for (const [key, value] of Object.entries(node.headers ?? {})) {
    if (value) headers.set(key, Array.isArray(value) ? value.join(', ') : value)
  }

  const url = new URL(node.url ?? '/', `https://${node.headers?.host ?? 'localhost'}`)
  let body: Buffer | undefined
  if (node.method !== 'GET' && node.method !== 'HEAD') {
    const chunks: Buffer[] = []
    for await (const chunk of node) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
    body = chunks.length ? Buffer.concat(chunks) : undefined
  }
  return new Request(url, { method: node.method ?? 'GET', headers, body })
}

export default async function handler(input: Request | IncomingMessage) {
  try {
    const { api } = await import('../src/server/api')
    return await api.fetch(isFetchRequest(input) ? input : await toRequest(input as IncomingMessage))
  } catch (error) {
    const e = error as Error
    return new Response(`api failed: ${e?.message}\n${e?.stack}`, {
      status: 500,
      headers: { 'content-type': 'text/plain' },
    })
  }
}
