'use client'

import Image from 'next/image'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { revealUp } from '@/lib/motion-config'

const menuItems = {
  'Morning Delight': [
    { title: 'The Classic', detail: 'Scrambled or fried eggs on toast, grilled tomatoes, beef sausage, bacon & baked beans.', price: 'K31,700.00' },
    { title: 'Continental', detail: 'Toast, muffin of the day, Greek yogurt, fruit salad, butter, jam & honey.', price: 'K28,000.00' },
    { title: 'Yogurt Bowl', detail: 'Granola served with yogurt and harvest fruits.', price: 'K34,500.00' },
    { title: 'Eggs on Toast', detail: 'Two fried or scrambled eggs on toast.', price: 'K20,000.00' },
    { title: 'Savory French Toast', detail: '', price: 'K15,000.00' },
    { title: 'Pancakes', detail: 'Stacked and drizzled with maple syrup.', price: 'K15,000.00' },
  ],
  Lunch: [
    { title: 'Tuna and Pasta Salad', detail: '', section: 'Salads', price: 'K30,500.00' },
    { title: 'Lemon and Herb Chicken Bowl', detail: '', section: 'Salads', price: 'K34,500.00' },
    { title: 'Harvest Salad', detail: '', section: 'Salads', price: 'K25,000.00' },
    { title: 'Harvest Fried Rice', detail: '', section: 'Bowls & sides', price: 'K20,000.00' },
    { title: 'Santa Fe Steak and Rice Bowl', detail: '', section: 'Bowls & sides', price: 'K38,000.00' },
    { title: 'Loaded Steak Fries', detail: '', section: 'Bowls & sides', price: 'K25,000.00' },
    { title: 'Dirty Plantains', detail: '', section: 'Bowls & sides', price: 'K17,500.00' },
    { title: 'Chicken and Mushroom Tagliatelle', detail: '', section: 'Pasta', price: 'K38,000.00' },
    { title: 'Marinara mi Casa', detail: '', section: 'Pasta', price: 'K32,000.00' },
    { title: 'Caribbean Chicken Winglets', detail: 'Served with fries.', section: 'From the grill', price: 'K32,000.00' },
    { title: 'Steak and Roast Veggies', detail: '', section: 'From the grill', price: 'K36,000.00' },
    { title: 'Ribeye Royale', detail: 'Served with mashed potatoes or savory rice.', section: 'From the grill', price: 'K40,000.00' },
    { title: 'Garlic Butter Prawns', detail: 'Served with savory rice.', section: 'From the grill', price: 'K45,000.00' },
    { title: 'Grilled Pork Chop', detail: 'Served with fries.', section: 'From the grill', price: 'K35,000.00' },
  ],
  Cocktails: [
    { title: 'Cape Mac Fantasy', detail: 'Tequila, vodka, mango juice, rosella & soda.', price: 'K25,000.00' },
    { title: 'Seven Deadly Sins', detail: 'Vodka, gin, rum, tonic & harvest juice.', price: 'K25,000.00' },
    { title: 'Pumulani', detail: 'Vodka, Malibu, orange juice & passion fruit soda water.', price: 'K20,000.00' },
    { title: 'Mulanje', detail: 'Gin, melon cooler & tonic.', price: 'K22,000.00' },
    { title: 'Creme de Afrique', detail: 'Amarula, coffee liqueur, vanilla ice cream & cinnamon.', price: 'K17,000.00' },
  ],
  Mocktails: [
    { title: 'Lady Virginia', detail: 'Mango juice, rosella, soda water & pineapple cooler.', price: 'K12,000.00' },
    { title: 'Berry Fizz', detail: 'Cranberry juice, berry syrup, tonic & lemon juice.', price: 'K14,000.00' },
    { title: 'Orange Cooler', detail: '', price: 'K15,000.00' },
  ],
  Sweets: [
    { title: 'Apple Crumble', detail: '', price: 'K10,000.00' },
    { title: 'Chocolate Brownie', detail: '', price: 'K15,000.00' },
    { title: 'Ice Cream', detail: '', price: 'K15,000.00' },
    { title: 'Affogato', detail: '', price: 'K17,000.00' },
  ],
} as const

type MenuCategory = keyof typeof menuItems
const categories = Object.keys(menuItems) as MenuCategory[]

const menuSpotlights: Record<MenuCategory, { title: string; image: string; alt: string }> = {
  'Morning Delight': {
    title: 'Pancakes',
    image: '/images/pancakes.png',
    alt: 'A stack of golden pancakes drizzled with maple syrup and served with berries',
  },
  Lunch: {
    title: 'Chicken and Mushroom Tagliatelle',
    image: '/images/chicken-mushroom-tagliatelle.png',
    alt: 'Tagliatelle with browned chicken, sautéed mushrooms, parmesan, and parsley',
  },
  Cocktails: {
    title: 'Cape Mac Fantasy',
    image: '/images/cape-mac-fantasy.png',
    alt: 'A mango-orange cocktail with a rosella-red swirl and sparkling soda',
  },
  Mocktails: {
    title: 'Berry Fizz',
    image: '/images/berry-fizz.png',
    alt: 'A ruby berry mocktail with bubbles, ice, lemon, and fresh berries',
  },
  Sweets: {
    title: 'Apple Crumble',
    image: '/images/apple-crumble.png',
    alt: 'Warm baked apples beneath a golden oat crumble topping',
  },
}

export function MenuSection() {
  const [category, setCategory] = useState<MenuCategory>('Morning Delight')

  return (
    <section className="menu-section flave-menu-section section-pad" id="menu" aria-labelledby="menu-title">
      <div className="page-shell">
        <motion.div className="flave-menu-heading" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div>
            <p className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> Flave Café &amp; Bistro · Our menu</p>
            <h2 id="menu-title">From breakfast<br />to the <em>last pour.</em></h2>
          </div>
          <p>Easy mornings, long lunches, and a little something for later. Choose a menu to explore.</p>
        </motion.div>

        <div className="flave-menu-tabs" role="group" aria-label="Filter menu by category">
          {categories.map((item) => (
            <button
              className={`flave-menu-tab${category === item ? ' is-active' : ''}`}
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flave-menu-content">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              className="flave-menu-showcase"
              key={category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <Image src={menuSpotlights[category].image} alt={menuSpotlights[category].alt} fill sizes="(max-width: 760px) 100vw, 36vw" />
              <figcaption>
                <span>A taste of {category}</span>
                <strong>{menuSpotlights[category].title}</strong>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="flave-menu-panel" aria-live="polite" aria-label={`${category} menu`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="flave-menu-grid"
                key={category}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                {menuItems[category].map((item) => (
                  <article className="flave-menu-item" key={item.title}>
                    <div className="flave-menu-item-copy">
                      {'section' in item && <span className="flave-menu-item-section">{item.section}</span>}
                      <h3>{item.title}</h3>
                      {item.detail && <p>{item.detail}</p>}
                    </div>
                    <span className="flave-menu-price">{item.price}</span>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flave-menu-footer">
          <p>Please let us know about any dietary needs when you book.</p>
          <a className="text-link text-link-dark" href="#reservations">Plan your visit <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
