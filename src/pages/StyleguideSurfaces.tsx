import { ShoppingBag } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../components/Button'
import { CategoryTile, DealCard, DishCard, PromoBurger, PromoChicken, PromoFresh, ReviewCard } from '../components/Cards'
import { DishCardSkeleton, EmptyState, SectionHeading } from '../components/Display'
import { FreeDeliveryMeter, ToastPreview } from '../components/Layout'
import { Drawer, Modal, useToast } from '../components/Overlay'
import { CATEGORIES, FLASH_DEALS, MENU, PROMO_CODES, REVIEWS } from '../data'
import type { Order } from '../lib/store'
import { CouponCard } from './Offers'
import { OrderProgress } from './Orders'
import { Block } from './StyleguideParts'

export const DEMO_ORDER: Order = {
  reference: 'OB-DEMO1',
  createdAt: Date.now(),
  method: 'delivery',
  name: 'Sam',
  phone: '',
  slot: 'asap',
  payment: 'card',
  lines: [],
  quote: { subtotal: 0, discount: 0, deliveryFee: 0, serviceFee: 0, tax: 0, tip: 0, total: 0 },
}

export function StyleguideSurfaces() {
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const dish = MENU[0]

  return (
    <>
      <Block id="cards" title="Cards" note="Dish cards lift on hover; the whole card is one link and the add button sits above it.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          <div>
            <p className="mb-2 text-[12px] font-medium text-muted">Dish card</p>
            <DishCard dish={dish} />
          </div>
          <div>
            <p className="mb-2 text-[12px] font-medium text-muted">Hover, saveable, on deal</p>
            <DishCard dish={MENU.find((d) => d.slug === FLASH_DEALS[3].slug)!} force="hover" saveable />
          </div>
          <div>
            <p className="mb-2 text-[12px] font-medium text-muted">Loading</p>
            <DishCardSkeleton />
          </div>
          <div>
            <p className="mb-2 text-[12px] font-medium text-muted">Flash deal: ended</p>
            <DealCard deal={FLASH_DEALS[1]} featured secondsOverride={0} />
          </div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
          <div>
            <p className="mb-2 text-[12px] font-medium text-muted">Flash deal: compact</p>
            <DealCard deal={FLASH_DEALS[0]} />
          </div>
          <div>
            <p className="mb-2 text-[12px] font-medium text-muted">Review</p>
            <ReviewCard review={REVIEWS[0]} />
          </div>
          <div>
            <p className="mb-2 text-[12px] font-medium text-muted">Coupon</p>
            <CouponCard promo={PROMO_CODES[0]} />
          </div>
        </div>
        <p className="mt-8 mb-2 text-[12px] font-medium text-muted">Category tile: default, hover, focus, selected</p>
        <div className="flex flex-wrap gap-4 rounded-[var(--radius-md)] bg-lime p-6">
          <CategoryTile category={CATEGORIES[0]} onClick={() => {}} />
          <CategoryTile category={CATEGORIES[1]} onClick={() => {}} force="hover" />
          <CategoryTile category={CATEGORIES[2]} onClick={() => {}} force="focus" />
          <CategoryTile category={CATEGORIES[3]} onClick={() => {}} selected />
        </div>
        <p className="mt-8 mb-2 text-[12px] font-medium text-muted">Promo cards</p>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="grid gap-6">
            <PromoFresh />
            <PromoChicken />
          </div>
          <PromoBurger />
        </div>
        <div className="mt-8">
          <SectionHeading align="split" title="Section heading, split" body="Body copy sits on the right on desktop and below on mobile." />
        </div>
      </Block>

      <Block id="feedback" title="Feedback and progress">
        <div className="grid gap-6 lg:grid-cols-2">
          <EmptyState icon={<ShoppingBag aria-hidden />} title="Your cart is empty" body="Pick a craving from the menu and it will show up here." action={<Button variant="leaf">Browse the menu</Button>} />
          <div className="flex flex-col gap-4">
            <FreeDeliveryMeter subtotal={8500} />
            <FreeDeliveryMeter subtotal={14000} />
            <ToastPreview>Added Signature Smash Burger</ToastPreview>
            <Button variant="outline" size="sm" className="self-start" onClick={() => toast('This is a live toast.')}>
              Show a toast
            </Button>
          </div>
        </div>
        <div className="mt-8 rounded-[var(--radius-lg)] border p-6">
          <p className="mb-4 text-[12px] font-medium text-muted">Order progress (stage 2 of 5)</p>
          <OrderProgress order={DEMO_ORDER} stage={1} />
        </div>
      </Block>

      <Block id="overlays" title="Overlays" note="Focus moves in, Tab is trapped, Escape closes and focus returns to the button that opened it.">
        <div className="flex flex-wrap gap-3">
          <Button variant="leaf" onClick={() => setModal(true)}>
            Open modal
          </Button>
          <Button variant="outline" onClick={() => setDrawer(true)}>
            Open drawer
          </Button>
        </div>
        <Modal
          open={modal}
          onClose={() => setModal(false)}
          title="Leave a tip?"
          footer={
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setModal(false)}>
                Not now
              </Button>
              <Button variant="sun" onClick={() => setModal(false)}>
                Add 1 000 FCFA tip
              </Button>
            </div>
          }
        >
          <p className="text-[15px] text-muted">Every cent goes to your rider. You can change it at checkout.</p>
        </Modal>
        <Drawer open={drawer} onClose={() => setDrawer(false)} title="Drawer">
          <div className="p-6 text-[15px] text-muted">The cart and the mobile menu use this drawer.</div>
        </Drawer>
      </Block>
    </>
  )
}
