'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { motionConfig, revealUp } from '@/lib/motion-config'
import { gardenImage } from '@/lib/restaurant-images'

const discoveries = [
  { label: 'A little escape', title: 'Dine beneath the canopy', description: 'Settle into the garden and let the day slow down around you.', image: gardenImage, alt: 'A garden table beneath a white canopy', href: '#experience' },
  { label: 'Made with care', title: 'Chicken and mushroom tagliatelle', description: 'A comforting favorite from the lunch menu, made for a slower afternoon.', image: '/images/chicken-mushroom-tagliatelle.png', alt: 'Chicken and mushroom tagliatelle served in a ceramic bowl', href: '#menu' },
  { label: 'From the bar', title: 'Raise a glass', description: 'From Cape Mac Fantasy to a fresh Berry Fizz, find a pour for the moment.', image: '/images/cape-mac-fantasy.png', alt: 'A mango and rosella cocktail served in the garden', href: '#menu' },
]

export function DiscoverySection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const scrollTrack = (direction: number) => {
    const track = trackRef.current
    const card = track?.firstElementChild as HTMLElement | null
    if (track && card) track.scrollBy({ left: direction * (card.offsetWidth + 18), behavior: 'smooth' })
  }
  const updateActiveCard = () => {
    const track = trackRef.current
    const card = track?.firstElementChild as HTMLElement | null
    if (track && card) setActiveIndex(Math.round(track.scrollLeft / (card.offsetWidth + 18)))
  }

  return (
    <section className="discovery-section section-pad" aria-labelledby="discovery-title">
      <div className="discovery-shell page-shell">
        <div className="discovery-heading">
          <motion.div variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> Find your way in</p>
            <h2 id="discovery-title">A little more <em>outside.</em></h2>
          </motion.div>
          <div className="discovery-controls">
            <button className="round-control" type="button" aria-label="Scroll experiences left" onClick={() => scrollTrack(-1)}><ArrowLeft size={16} aria-hidden="true" /></button>
            <button className="round-control" type="button" aria-label="Scroll experiences right" onClick={() => scrollTrack(1)}><ArrowRight size={16} aria-hidden="true" /></button>
          </div>
        </div>
        <div className="discovery-track" ref={trackRef} onScroll={updateActiveCard} aria-label="Dining experiences">
          {discoveries.map((item, index) => (
            <motion.article className={`discovery-card ${activeIndex === index ? 'is-active' : ''}`} key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ ...motionConfig.spring.gentle, delay: index * 0.08 }} whileHover={{ y: -5 }}>
              <a href={item.href} className="discovery-card-link">
                <span className="discovery-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 78vw, 34vw" /></span>
                <span className="discovery-card-copy"><span className="discovery-label">{item.label}</span><strong>{item.title}</strong><span className="discovery-description">{item.description}</span><span className="discovery-link">Explore <ArrowUpRight size={14} aria-hidden="true" /></span></span>
              </a>
            </motion.article>
          ))}
        </div>
        <p className="discovery-hint">A few ways to enjoy the garden</p>
      </div>
    </section>
  )
}
