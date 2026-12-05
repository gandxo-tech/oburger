import { RotateCcw } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

import { Button } from '../components/Button'
import { cx } from '../lib/hooks'
import { Block } from './StyleguideParts'

// Mirrors @theme in src/styles.css
const COLORS = [
  { name: 'Forest', token: 'forest', hex: '#1b1410', use: 'Hero, nav, footer, dark bands' },
  { name: 'Forest 2', token: 'forest-2', hex: '#120d0a', use: 'Pressed charcoal' },
  { name: 'Leaf', token: 'leaf', hex: '#c8102e', use: 'Add buttons, links, focus ring' },
  { name: 'Leaf 2', token: 'leaf-2', hex: '#e01a38', use: 'Leaf hover' },
  { name: 'Sun', token: 'sun', hex: '#ffc233', use: 'Primary CTA, display accent, badges' },
  { name: 'Sun 2', token: 'sun-2', hex: '#ffd45c', use: 'Sun hover' },
  { name: 'Sun soft', token: 'sun-soft', hex: '#ffe9a8', use: 'Yellow promo, notices' },
  { name: 'Lime', token: 'lime', hex: '#ffdfc2', use: 'Category band' },
  { name: 'Lime soft', token: 'lime-soft', hex: '#fff1e0', use: 'Selected rows, success' },
  { name: 'Tomato', token: 'tomato', hex: '#e0311f', use: 'Burger promo fill, large type only' },
  { name: 'Tomato ink', token: 'tomato-ink', hex: '#b31f11', use: 'Errors, small red text' },
  { name: 'Paper', token: 'paper', hex: '#ffffff', use: 'Page background' },
  { name: 'Card', token: 'card', hex: '#f7f3ee', use: 'Dish cards, image wells' },
  { name: 'Card 2', token: 'card-2', hex: '#efe8df', use: 'Card hover' },
  { name: 'Line', token: 'line', hex: '#ebe2d7', use: 'Hairlines' },
  { name: 'Line strong', token: 'line-strong', hex: '#d6c9b9', use: 'Input borders' },
  { name: 'Ink', token: 'ink', hex: '#191310', use: 'Text' },
  { name: 'Muted', token: 'muted', hex: '#5d534c', use: 'Secondary text (AA on paper, card, lime)' },
  { name: 'Faint', token: 'faint', hex: '#a1948a', use: 'Placeholders, decoration only' },
  { name: 'On forest muted', token: 'on-forest-muted', hex: '#e6dbcd', use: 'Body text on forest' },
]

function lum(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

const TYPE = [
  { label: 'Hero', spec: '96px / 700 / -0.03em', cls: 'text-[clamp(3.2rem,1.6rem+5.4vw,6rem)] leading-[1.02] font-bold tracking-[-0.03em]', sample: 'Delicious' },
  { label: 'Page title', spec: '64px / 700', cls: 'text-[clamp(2.4rem,1.4rem+3vw,4rem)] leading-[1.04] font-bold', sample: 'Menu & flavors' },
  { label: 'Section', spec: '42px / 600', cls: 'text-[clamp(1.9rem,1.2rem+1.8vw,2.6rem)] leading-[1.1] font-semibold', sample: 'Our top picks' },
  { label: 'Promo', spec: '38px / 700', cls: 'text-[38px] leading-[1.05] font-bold', sample: 'Loaded beef burgers' },
  { label: 'Card title', spec: '18px / 600', cls: 'text-[18px] font-semibold', sample: 'O’Classic Burger' },
  { label: 'Body', spec: '16px / 400 / 1.7', cls: 'text-[16px] leading-relaxed', sample: 'We connect hungry people with food worth waiting for.' },
  { label: 'Small', spec: '14px / 400', cls: 'text-[14px] text-muted', sample: 'Frites & snacks' },
  { label: 'Micro', spec: '12–13px / 500', cls: 'text-[13px] font-medium', sample: '18 min | 450 kcal' },
]

const SPACING = [4, 8, 12, 16, 24, 32, 40, 64, 96]
const RADII = [
  { name: 'xs', v: '10px' },
  { name: 'sm', v: '14px', use: 'Inputs, small tiles' },
  { name: 'md', v: '20px', use: 'Dish cards' },
  { name: 'lg', v: '28px', use: 'Promos, dialogs' },
  { name: 'xl', v: '40px', use: 'Bands' },
  { name: 'full', v: '9999px', use: 'Buttons, chips' },
]
const SHADOWS = ['card', 'float', 'drawer', 'food']
const MOTION = [
  { name: '--duration-fast', v: '150ms', use: 'Hover, press' },
  { name: '--duration-base', v: '260ms', use: 'Cards, nav underline' },
  { name: '--duration-slow', v: '520ms', use: 'Image zoom, meters' },
  { name: '--ease-out', v: 'cubic-bezier(.22,1,.36,1)', use: 'Everything that settles' },
  { name: '--ease-spring', v: 'cubic-bezier(.34,1.56,.64,1)', use: 'Cart count pop' },
]
const KEYFRAMES = ['animate-float', 'animate-spin-slow', 'animate-pop', 'animate-wiggle', 'animate-ping-soft']

export function StyleguideFoundations() {
  const [replay, setReplay] = useState(0)
  return (
    <>
      <Block id="colours" title="Colour" note="Contrast ratios are against ink text and white text. Tomato is for fills and display type only; small red text uses tomato ink.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {COLORS.map((c) => (
            <div key={c.token} className="overflow-hidden rounded-[var(--radius-md)] border">
              <div className="h-24" style={{ background: c.hex }} />
              <div className="p-3">
                <p className="text-[14px] font-semibold">{c.name}</p>
                <p className="font-mono text-[12px] text-muted">
                  {c.hex} --color-{c.token}
                </p>
                <p className="mt-1 text-[12px] text-muted">{c.use}</p>
                <p className="mt-1 text-[12px] text-muted tabular-nums">
                  Ink {ratio(c.hex, '#121813').toFixed(1)}, white {ratio(c.hex, '#ffffff').toFixed(1)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Block>

      <Block id="type" title="Type" note="Outfit (Google Fonts), 400 to 800. Headings balance their lines.">
        <div className="flex flex-col divide-y">
          {TYPE.map((t) => (
            <div key={t.label} className="grid gap-2 py-4 md:grid-cols-[180px_1fr] md:items-baseline">
              <div>
                <p className="text-[14px] font-semibold">{t.label}</p>
                <p className="text-[12px] text-muted">{t.spec}</p>
              </div>
              <p className={cx(t.cls, 'min-w-0 truncate')}>{t.sample}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block id="spacing" title="Spacing" note="Tailwind's 4px scale. Page gutters are clamp(16px, 5vw, 100px); sections are 96 to 112px apart on desktop.">
        <div className="flex flex-wrap items-end gap-5">
          {SPACING.map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className="rounded-[4px] bg-leaf" style={{ width: s, height: s }} />
              <span className="text-[12px] text-muted">{s}px</span>
            </div>
          ))}
        </div>
      </Block>

      <Block id="radii" title="Radii" note="Squircle corners everywhere (corner-shape: squircle), one step larger than a plain radius. Circles opt out with .round.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {RADII.map((r) => (
            <div key={r.name} className="flex flex-col gap-2">
              <div className={cx('h-24 border-2 border-leaf bg-lime-soft', r.name === 'full' && 'round')} style={{ borderRadius: r.name === 'full' ? 9999 : `var(--radius-${r.name})` }} />
              <span className="text-[13px] font-medium">
                {r.name} {r.v}
              </span>
              {r.use && <span className="text-[12px] text-muted">{r.use}</span>}
            </div>
          ))}
        </div>
      </Block>

      <Block id="shadows" title="Shadows">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {SHADOWS.map((s) => (
            <div key={s} className="flex h-28 items-end rounded-[var(--radius-md)] bg-white p-4 text-[13px] font-medium" style={{ boxShadow: `var(--shadow-${s})` }}>
              --shadow-{s}
            </div>
          ))}
        </div>
      </Block>

      <Block id="motion" title="Motion" note="Page fades, scroll reveals and the hero float. Everything non-essential stops under prefers-reduced-motion.">
        <div className="grid gap-8 lg:grid-cols-2">
          <dl className="flex flex-col divide-y">
            {MOTION.map((m) => (
              <div key={m.name} className="grid grid-cols-[1fr_1fr] gap-3 py-3 text-[14px]">
                <dt className="font-mono text-[13px]">{m.name}</dt>
                <dd>
                  {m.v} <span className="block text-[12px] text-muted">{m.use}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div>
            <Button variant="outline" size="sm" icon={<RotateCcw className="size-4" aria-hidden />} onClick={() => setReplay((n) => n + 1)}>
              Replay
            </Button>
            <div key={replay} className="mt-5 grid grid-cols-3 gap-4 sm:grid-cols-5">
              {KEYFRAMES.map((k) => (
                <div key={k} className="flex flex-col items-center gap-2">
                  <div className="flex size-20 items-center justify-center rounded-[var(--radius-md)] bg-card">
                    <span className={cx('round block size-8 rounded-full bg-sun', k)} />
                  </div>
                  <span className="text-center text-[11px] text-muted">{k}</span>
                </div>
              ))}
            </div>
            <motion.div key={`r${replay}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="mt-5 rounded-[var(--radius-md)] bg-lime-soft p-4 text-[14px]">
              Reveal: fade up 18px over 550ms with ease-out.
            </motion.div>
          </div>
        </div>
      </Block>
    </>
  )
}
