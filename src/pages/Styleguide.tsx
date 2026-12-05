import { useState } from 'react'

import { PageHeader } from '../components/Layout'
import { useDocumentTitle } from '../lib/hooks'
import { StyleguideFoundations } from './StyleguideFoundations'
import { StyleguideInputs } from './StyleguideInputs'
import { Block } from './StyleguideParts'
import { StyleguideSurfaces } from './StyleguideSurfaces'

const NAV = ['colours', 'type', 'spacing', 'radii', 'shadows', 'motion', 'buttons', 'badges', 'controls', 'forms', 'cards', 'feedback', 'overlays']

export function Styleguide() {
  useDocumentTitle('Style guide')

  return (
    <>
      <PageHeader title="Style guide" body="The O’Burger design system, drawn with the real components. Hover, focus and pressed states are pinned with data-force.">
        <nav aria-label="Style guide sections" className="mt-8 flex flex-wrap gap-2">
          {NAV.map((n) => (
            <a key={n} href={`#${n}`} className="round inline-flex h-10 items-center rounded-full border border-white/30 px-4 text-[14px] capitalize hover:bg-white hover:text-forest">
              {n}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="container-page pb-24">
        <StyleguideFoundations />
        <StyleguideInputs />
        <StyleguideSurfaces />
      </div>
    </>
  )
}
