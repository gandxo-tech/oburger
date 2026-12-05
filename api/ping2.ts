// Temporary diagnostic: isolates the shared data module.
import { MENU, SITE } from '../src/data'

export const config = { runtime: 'edge' }

export default function handler() {
  return new Response(`data ok: ${MENU.length} dishes, ${SITE.name}`, { headers: { 'content-type': 'text/plain' } })
}
