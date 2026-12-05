// Temporary diagnostic: reports why importing the shared API fails.
export const config = { runtime: 'edge' }

export default async function handler() {
  try {
    const mod = await import('../src/server/api')
    const res = await mod.api.fetch(new Request('https://example.com/api/health'))
    return new Response(`api ok: ${res.status} ${await res.text()}`, { headers: { 'content-type': 'text/plain' } })
  } catch (error) {
    const e = error as Error
    return new Response(`api import/run failed: ${e?.message}\n${e?.stack}`, {
      status: 500,
      headers: { 'content-type': 'text/plain' },
    })
  }
}
