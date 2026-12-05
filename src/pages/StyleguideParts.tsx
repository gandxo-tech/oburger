import type { ReactNode } from 'react'

import { cx } from '../lib/hooks'

/** A titled block in the style guide. */
export function Block({ id, title, children, note }: { id: string; title: string; children: ReactNode; note?: string }) {
  return (
    <section id={id} className="scroll-mt-28 border-t py-12" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="text-[26px] font-semibold">
        {title}
      </h2>
      {note && <p className="mt-1 max-w-[640px] text-[15px] text-muted">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}

export function Cell({ label, children, dark }: { label: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[12px] font-medium text-muted">{label}</span>
      <div className={cx('flex min-h-16 items-center rounded-[var(--radius-sm)] p-3', dark ? 'on-dark bg-forest' : 'bg-card')}>{children}</div>
    </div>
  )
}
