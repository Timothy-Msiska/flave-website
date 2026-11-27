'use client'

import Image from 'next/image'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { useState } from 'react'
import { motionConfig, revealMask, revealUp } from '@/lib/motion-config'
import { chefImage, gardenImage } from '@/lib/restaurant-images'

const photographs = [
  { id: 'garden', category: 'The garden', title: 'A table beneath the canopy', image: gardenImage, alt: 'White canopy and low garden table set on the lawn', shape: 'gallery-tall' },
  { id: 'chef', category: 'The kitchen', title: 'The chef behind the table', image: chefImage, alt: 'The chef standing among the garden greenery', shape: 'gallery-square' },
  { id: 'pancakes', category: 'The kitchen', title: 'Pancakes for a slow morning', image: '/images/pancakes.png', alt: 'A stack of golden pancakes with maple syrup and berries', shape: 'gallery-square' },
  { id: 'tagliatelle', category: 'The kitchen', title: 'Chicken and mushroom tagliatelle', image: '/images/chicken-mushroom-tagliatelle.png', alt: 'Tagliatelle with browned chicken and sautéed mushrooms', shape: 'gallery-wide' },
  { id: 'apple-crumble', category: 'The kitchen', title: 'A warm apple crumble', image: '/images/apple-crumble.png', alt: 'Apple crumble with a golden oat topping in a ceramic ramekin', shape: 'gallery-square' },
  { id: 'cocktail', category: 'The bar', title: 'Cape Mac Fantasy', image: '/images/cape-mac-fantasy.png', alt: 'A mango-orange cocktail with a rosella-red swirl', shape: 'gallery-square' },
  { id: 'mocktail', category: 'The bar', title: 'Berry Fizz', image: '/images/berry-fizz.png', alt: 'A ruby berry mocktail with lemon and ice', shape: 'gallery-square' },
  { id: 'dining-room', category: 'The table', title: 'An evening at Flave', image: '/images/dining-room.png', alt: 'A warmly lit dining room with a candlelit table set for guests', shape: 'gallery-wide' },
]
const filters = ['Everything', 'The garden', 'The kitchen', 'The bar', 'The table']

export function GallerySection() {
  const [filter, setFilter] = useState('Everything')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const visiblePhotos = filter === 'Everything' ? photographs : photographs.filter((photo) => photo.category === filter)
  const activePhoto = activeIndex === null ? null : photographs[activeIndex]
  const movePhoto = (direction: number) => {
    if (activeIndex === null) return
    setActiveIndex((activeIndex + direction + photographs.length) % photographs.length)
  }

  return (
    <section className="gallery-section section-pad" id="gallery" aria-labelledby="gallery-title">
      <div className="gallery-shell page-shell">
        <div className="gallery-heading">
          <div>
            <motion.p className="eyebrow eyebrow-dark" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow-line" /> A look around</motion.p>
            <motion.h2 id="gallery-title" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>A little life <em>in the garden.</em></motion.h2>
          </div>
          <motion.p className="gallery-intro" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>A glimpse of the garden, the kitchen, and the moments shared around the table.</motion.p>
        </div>
        <div className="gallery-filter" role="group" aria-label="Filter photographs">
          {filters.map((item) => (
            <button key={item} className={`gallery-filter-button ${filter === item ? 'is-active' : ''}`} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item}{filter === item && <motion.span layoutId="gallery-filter-dot" className="gallery-filter-dot" />}
            </button>
          ))}
        </div>
        <LayoutGroup>
          <motion.div className="gallery-grid" layout>
            <AnimatePresence mode="popLayout">
              {visiblePhotos.map((photo, index) => {
                const photoIndex = photographs.findIndex((item) => item.id === photo.id)
                return (
                  <motion.figure className={`gallery-card ${photo.shape}`} key={photo.id} layout initial={{ opacity: 0, scale: 0.94, y: 22 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ ...motionConfig.spring.gentle, delay: index * 0.05 }}>
                    <button className="gallery-photo-button" type="button" onClick={() => setActiveIndex(photoIndex)} aria-label={`Open photograph: ${photo.title}`}>
                      <motion.span className="gallery-photo-image" layoutId={`gallery-art-${photo.id}`}>
                        <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 45vw" />
                      </motion.span>
                      <span className="gallery-overlay"><span className="gallery-caption"><small>{photo.category}</small><strong>{photo.title}</strong></span><span className="gallery-open" aria-hidden="true"><ArrowUpRight size={17} /></span></span>
                    </button>
                  </motion.figure>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div className="lightbox-backdrop" role="presentation" onClick={() => setActiveIndex(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={`${activePhoto.category}: ${activePhoto.title}`} tabIndex={-1} autoFocus onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === 'Escape') setActiveIndex(null); if (event.key === 'ArrowRight') movePhoto(1); if (event.key === 'ArrowLeft') movePhoto(-1) }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={motionConfig.spring.standard}>
            <button className="lightbox-close" type="button" onClick={() => setActiveIndex(null)} aria-label="Close gallery"><X size={21} aria-hidden="true" /></button>
            <button className="lightbox-arrow lightbox-prev" type="button" aria-label="Previous photograph" onClick={() => movePhoto(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
            <motion.div className="lightbox-image" layoutId={`gallery-art-${activePhoto.id}`} drag="x" dragDirectionLock dragConstraints={{ left: 0, right: 0 }} dragElastic={0.08} onDragEnd={(_, info) => { if (info.offset.x < -70) movePhoto(1); else if (info.offset.x > 70) movePhoto(-1) }}>
              <Image src={activePhoto.image} alt={activePhoto.alt} fill sizes="(max-width: 760px) 92vw, 80vw" />
            </motion.div>
            <button className="lightbox-arrow lightbox-next" type="button" aria-label="Next photograph" onClick={() => movePhoto(1)}><ArrowRight size={20} aria-hidden="true" /></button>
            <motion.div className="lightbox-caption" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <span>{activePhoto.category} · 0{activeIndex + 1} / 0{photographs.length}</span><h3>{activePhoto.title}</h3>
            </motion.div>
          </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
