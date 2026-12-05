import { Bike, CreditCard, Plus, Search, X } from 'lucide-react'
import { useState } from 'react'

import { BUTTON_VARIANTS, Button, ICON_TONES, IconButton, type ButtonVariant } from '../components/Button'
import { SaveButton } from '../components/Cards'
import { BADGE_TONES, Badge, Chip, Countdown, QtyStepper, StarInput, Stars } from '../components/Display'
import { CheckRow, ChoiceGroup, Field, FormMessage, Input, Segmented, Select, Textarea } from '../components/Form'
import { NewsletterForm } from '../components/Layout'
import { useToast } from '../components/Overlay'
import { MENU } from '../data'
import { cx } from '../lib/hooks'
import { Block, Cell } from './StyleguideParts'

const STATES = [
  { label: 'Default', force: undefined },
  { label: 'Hover', force: 'hover' },
  { label: 'Focus', force: 'focus' },
  { label: 'Pressed', force: 'pressed' },
] as const

export function StyleguideInputs() {
  const toast = useToast()
  const [qty, setQty] = useState(2)
  const [rating, setRating] = useState(4)
  const [method, setMethod] = useState<'delivery' | 'pickup'>('delivery')
  const [pay, setPay] = useState<'card' | 'wallet' | 'cash'>('card')
  const [seg, setSeg] = useState<'all' | 'veg' | 'spicy'>('all')
  const [check, setCheck] = useState(true)
  const dish = MENU[0]

  return (
    <>
      <Block id="buttons" title="Buttons">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Button variants and states">
          <table className="w-full min-w-[760px] border-separate border-spacing-2 text-left">
            <thead>
              <tr className="text-[12px] text-muted">
                <th className="font-medium">Variant</th>
                {[...STATES.map((s) => s.label), 'Disabled', 'Loading'].map((s) => (
                  <th key={s} className="font-medium">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BUTTON_VARIANTS.map((v: ButtonVariant) => (
                <tr key={v}>
                  <td className="text-[13px] font-medium">{v}</td>
                  {STATES.map((s) => (
                    <td key={s.label} className={cx('rounded-[var(--radius-sm)] p-3', v === 'outline-light' ? 'on-dark bg-forest' : 'bg-card')}>
                      <Button variant={v} size="sm" force={s.force} tabIndex={-1}>
                        Order now
                      </Button>
                    </td>
                  ))}
                  <td className={cx('rounded-[var(--radius-sm)] p-3', v === 'outline-light' ? 'on-dark bg-forest' : 'bg-card')}>
                    <Button variant={v} size="sm" disabled>
                      Order now
                    </Button>
                  </td>
                  <td className={cx('rounded-[var(--radius-sm)] p-3', v === 'outline-light' ? 'on-dark bg-forest' : 'bg-card')}>
                    <Button variant={v} size="sm" loading>
                      Order now
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Cell label="Sizes: sm, md, lg">
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </Cell>
          <Cell label="Icon buttons (sm)">
            <div className="flex flex-wrap gap-2">
              {ICON_TONES.map((t) => (
                <IconButton key={t} tone={t} size="sm" aria-label={t}>
                  <Plus aria-hidden />
                </IconButton>
              ))}
            </div>
          </Cell>
          <Cell label="Icon button: disabled">
            <IconButton tone="leaf" size="sm" aria-label="Disabled" disabled>
              <X aria-hidden />
            </IconButton>
          </Cell>
        </div>
      </Block>

      <Block id="badges" title="Badges, ratings">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Cell label="Badge tones">
            <div className="flex flex-wrap gap-2">
              {BADGE_TONES.filter((t) => t !== 'forest').map((t) => (
                <Badge key={t} tone={t}>
                  {t}
                </Badge>
              ))}
            </div>
          </Cell>
          <Cell label="Badge on forest" dark>
            <Badge tone="forest">New this week</Badge>
          </Cell>
          <Cell label="Stars and rating pill">
            <div className="flex flex-wrap items-center gap-4">
              <Stars value={4.5} />
              <Stars value={4.8} size={20} />
            </div>
          </Cell>
          <Cell label="Countdown">
            <div className="flex flex-wrap items-center gap-3">
              <Countdown seconds={6332} tone="white" />
              <Countdown seconds={0} />
            </div>
          </Cell>
        </div>
      </Block>

      <Block id="controls" title="Controls">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Cell label="Chip: default, hover, focus, selected, disabled">
            <div className="flex flex-wrap gap-2">
              <Chip>Vegan</Chip>
              <Chip force="hover">Vegan</Chip>
              <Chip force="focus">Vegan</Chip>
              <Chip selected>Vegan</Chip>
              <Chip disabled>Vegan</Chip>
            </div>
          </Cell>
          <Cell label="Quantity: interactive, at minimum, disabled">
            <div className="flex flex-wrap gap-2">
              <QtyStepper value={qty} onChange={setQty} />
              <QtyStepper value={1} onChange={() => {}} size="sm" label="Min" />
              <QtyStepper value={3} onChange={() => {}} size="sm" disabled label="Disabled" />
            </div>
          </Cell>
          <Cell label="Segmented">
            <Segmented
              label="Diet"
              value={seg}
              onChange={setSeg}
              options={[
                { value: 'all', label: 'All' },
                { value: 'veg', label: 'Veg' },
                { value: 'spicy', label: 'Spicy' },
              ]}
            />
          </Cell>
          <Cell label="Save heart: interactive, hover, focus">
            <span className="flex items-center gap-1">
              <SaveButton slug={dish.slug} name={dish.name} />
              <SaveButton slug={dish.slug} name={dish.name} force="hover" />
              <SaveButton slug={dish.slug} name={dish.name} force="focus" />
            </span>
          </Cell>
          <Cell label="Star input">
            <StarInput value={rating} onChange={setRating} name="sg-rating" />
          </Cell>
        </div>
      </Block>

      <Block id="forms" title="Forms">
        <div className="grid gap-6 lg:grid-cols-3">
          <Field label="Default">
            <Input placeholder="you@example.com" />
          </Field>
          <Field label="Focus">
            <Input force="focus" defaultValue="Priya S." />
          </Field>
          <Field label="Hover">
            <Input force="hover" defaultValue="Boulevard de la Marina" />
          </Field>
          <Field label="Error" error="Enter a 4 to 6 digit postal code.">
            <Input defaultValue="941" />
          </Field>
          <Field label="Disabled">
            <Input disabled defaultValue="Cotonou" />
          </Field>
          <Field label="With hint" hint="Only for the rider." optional>
            <Input type="tel" />
          </Field>
          <Field label="Select">
            <Select defaultValue="asap">
              <option value="asap">As soon as possible</option>
              <option value="18:00">Today at 18:00</option>
            </Select>
          </Field>
          <Field label="Search">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden />
              <Input className="pl-10" placeholder="Search the menu" />
            </div>
          </Field>
          <Field label="Textarea">
            <Textarea rows={3} placeholder="Gate code, floor..." />
          </Field>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <ChoiceGroup
            legend="Choice cards (delivery method)"
            value={method}
            onChange={setMethod}
            options={[
              { value: 'delivery', label: 'Delivery', detail: '25 to 35 min', icon: <Bike aria-hidden /> },
              { value: 'pickup', label: 'Pickup', detail: 'Ready in 12 to 18 min', icon: <CreditCard aria-hidden /> },
            ]}
          />
          <ChoiceGroup
            legend="Choice cards with error and disabled option"
            value={pay}
            onChange={setPay}
            columns={3}
            error="Choose how you want to pay."
            options={[
              { value: 'card', label: 'Card', icon: <CreditCard aria-hidden /> },
              { value: 'wallet', label: 'Wallet', icon: <Plus aria-hidden /> },
              { value: 'cash', label: 'Cash', disabled: true },
            ]}
          />
          <div className="-mx-3">
            <CheckRow checked={check} onChange={setCheck} label="Extra cheese" aside="+500 FCFA" />
            <CheckRow checked={false} onChange={() => {}} label="Smoked bacon (disabled)" aside="+800 FCFA" disabled />
          </div>
          <div className="flex flex-col gap-3">
            <FormMessage tone="error">We could not reach the kitchen. Check your connection and try again.</FormMessage>
            <FormMessage tone="success">Thanks! Your review is live below.</FormMessage>
          </div>
          <div className="on-dark rounded-[var(--radius-md)] bg-forest p-5">
            <p className="mb-3 text-[14px] font-medium text-white">Newsletter form (on forest)</p>
            <NewsletterForm />
          </div>
          <div className="rounded-[var(--radius-md)] border p-5">
            <p className="mb-3 text-[14px] font-medium">Newsletter form (light)</p>
            <NewsletterForm tone="light" />
          </div>
        </div>
        <div className="mt-8">
          <Button variant="outline" size="sm" onClick={() => toast('This is a live toast.')}>
            Show a toast
          </Button>
        </div>
      </Block>
    </>
  )
}
