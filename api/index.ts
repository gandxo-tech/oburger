// The same API routes the Cloudflare Worker serves, as a Vercel Edge function.
// The Edge runtime calls the default export with a fetch `Request`.
export const config = { runtime: 'edge' }

export default async function handler(request: Request) {
  const { api } = await import('../src/server/api')
  return api.fetch(request)
}
