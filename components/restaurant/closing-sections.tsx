'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { motionConfig, revealUp } from '@/lib/motion-config'
import { gardenImage } from '@/lib/restaurant-images'

export function GardenNoteSection() {
  return (
    <section className="garden-note-section section-pad" aria-labelledby="garden-note-title">
      <div className="garden-note-shell page-shell">
        <motion.p className="eyebrow eyebrow-dark" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow-line" /> Take a moment</motion.p>
        <motion.h2 id="garden-note-title" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>Good food. Open air.<br /><em>Good company.</em></motion.h2>
        <motion.p variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>A place to step away from the rush, gather around the table, and let the garden set the pace.</motion.p>
      </div>
    </section>
  )
}

export function ClosingCallToAction() {
  const reduceMotion = useReducedMotion()
  const imageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] })
  const imageScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1.08, 1])
  const imageY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [18, -18])

  return (
    <section className="closing-cta" aria-labelledby="closing-cta-title">
      <motion.div ref={imageRef} className="closing-cta-image" initial={{ clipPath: 'inset(0 0 100% 0)' }} whileInView={{ clipPath: 'inset(0 0 0 0)' }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: motionConfig.duration.cinematic, ease: [0.22, 1, 0.36, 1] as const }} style={{ scale: imageScale, y: imageY }}>
        <Image src={gardenImage} alt="A garden dining table prepared beneath a white canopy" fill sizes="100vw" />
      </motion.div>
      <div className="closing-cta-shade" aria-hidden="true" />
      <motion.div className="closing-cta-copy page-shell" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}>
        <motion.p className="eyebrow" variants={revealUp}><span className="eyebrow-line" /> A place in the garden</motion.p>
        <motion.h2 id="closing-cta-title" variants={revealUp}>Set a place for<br /><em>something lovely.</em></motion.h2>
        <motion.a className="button button-cream" href="#reservations" variants={revealUp} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>Find your table <ArrowUpRight size={15} aria-hidden="true" /></motion.a>
      </motion.div>
      <div className="closing-cta-note" aria-hidden="true"><span /> A quieter kind of evening</div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <motion.div className="footer-main page-shell" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <div className="footer-brand">
          <a className="wordmark footer-wordmark" href="#top" aria-label="Flave Café & Bistro home"><img className="wordmark-image" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8738-m0c9sC7DSCGl0INy9OjogeDlPaUBfT.jpeg" alt="" /><span className="wordmark-type">FLAVE CAFÉ<small>CAFÉ &amp; BISTRO</small></span></a>
          <p>Breakfast, lunch, coffee<br />and cocktails worth lingering over.</p>
          <a className="footer-social" href="#gallery" aria-label="See photographs of the garden"><ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="footer-column"><span>Come by</span><p>Open-air garden dining<br />A table among the greenery</p><a href="#reservations">Plan your visit</a></div>
        <div className="footer-column"><span>Find your way</span><a href="#story">Our story</a><a href="#menu">The menu</a><a href="#experience">The garden</a><a href="#gallery">Gallery</a></div>
        <div className="footer-column"><span>Good to know</span><p>Thoughtful cooking<br />Outdoor tables<br />Reservations welcome</p><a href="#reservations" className="footer-reserve">Request a table <ArrowUpRight size={14} aria-hidden="true" /></a></div>
      </motion.div>
      <div className="footer-bottom page-shell"><span>© 2026 Flave Café &amp; Bistro</span><span>Made for time well spent <span className="footer-leaf" aria-hidden="true">✳</span></span><a href="#top">Back to top ↑</a></div>
    </footer>
  )
}
