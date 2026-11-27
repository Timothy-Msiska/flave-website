'use client'

import Image from 'next/image'
import { ArrowDown, ArrowUpRight, MoveDownRight } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { motionConfig } from '@/lib/motion-config'
import { gardenImage } from '@/lib/restaurant-images'

export function HeroSection() {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 650], [0, reduceMotion ? 0 : 90])
  const contentY = useTransform(scrollY, [0, 600], [0, reduceMotion ? 0 : -34])

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <motion.div className="hero-image-wrap" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] as const }} style={{ y: imageY }}>
        <Image src={gardenImage} alt="Open-air dining table beneath a white canopy in a lush garden" fill priority sizes="100vw" className="hero-image" />
      </motion.div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <motion.div className="hero-content page-shell" style={{ y: contentY }}>
        <motion.div className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}>
          <span className="eyebrow-line" /> Flave Café · Café &amp; Bistro
        </motion.div>
        <motion.h1 id="hero-title" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }}>
          A little pause<br />
          in <em>good company.</em>
        </motion.h1>
        <motion.p className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.68, duration: 0.75 }}>
          Start the day slowly, stay for lunch, or drop in for a cocktail. At Flave, there&apos;s always room at the table.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.84, ...motionConfig.spring.standard }}>
          <a className="button button-light" href="#reservations">Plan your visit <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className="text-link text-link-light" href="#menu">Explore the menu <MoveDownRight size={15} aria-hidden="true" /></a>
        </motion.div>
      </motion.div>
      <div className="hero-meta">
        <span>FLAVE CAFÉ · CAFÉ &amp; BISTRO</span>
        <span>Reservations welcome</span>
      </div>
      <a className="scroll-cue" href="#story" aria-label="Scroll to discover our story">
        <motion.span animate={reduceMotion ? undefined : { y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}><ArrowDown size={16} aria-hidden="true" /></motion.span>
        <span>Scroll to explore</span>
      </a>
    </section>
  )
}
