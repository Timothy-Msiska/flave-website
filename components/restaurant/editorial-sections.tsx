'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { motionConfig, revealMask, revealUp } from '@/lib/motion-config'
import { chefImage, gardenImage } from '@/lib/restaurant-images'

const revealFromLeft = {
  hidden: { clipPath: 'inset(0 100% 0 0)', scale: 1.04 },
  visible: { clipPath: 'inset(0 0 0 0)', scale: 1, transition: { duration: motionConfig.duration.cinematic, ease: [0.22, 1, 0.36, 1] as const } },
}

const revealFromRight = {
  hidden: { clipPath: 'inset(0 0 0 100%)', scale: 1.04 },
  visible: { clipPath: 'inset(0 0 0 0)', scale: 1, transition: { duration: motionConfig.duration.cinematic, ease: [0.22, 1, 0.36, 1] as const } },
}

export function StorySection() {
  return (
    <section className="story-section section-pad" id="story" aria-labelledby="story-title">
      <div className="story-grid page-shell">
        <motion.div className="story-image-main image-reveal" variants={revealMask} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <Image src={gardenImage} alt="Garden table set beneath a white canopy, surrounded by greenery" fill sizes="(max-width: 760px) 100vw, 50vw" />
          <span className="image-index">01 / THE GARDEN</span>
        </motion.div>
        <div className="story-copy">
          <motion.p className="eyebrow eyebrow-dark" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow-line" /> A breath of fresh air</motion.p>
          <motion.h2 id="story-title" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            Stay for<br />the <em>garden.</em>
          </motion.h2>
          <motion.p className="body-copy" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
            Set beneath the trees, our outdoor tables make a meal feel like a moment. Come for the greenery, stay for the easy pace and thoughtful cooking.
          </motion.p>
          <motion.p className="body-copy body-copy-muted" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.18 }}>
            A welcoming garden, a considered table, and room to make the afternoon or evening your own.
          </motion.p>
          <motion.a className="text-link text-link-dark" href="#chef" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.26 }}>Meet our chef <ArrowUpRight size={15} aria-hidden="true" /></motion.a>
          <motion.div className="story-stamp" initial={{ opacity: 0, scale: 0.82, rotate: -12 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: 0.3, ...motionConfig.spring.gentle }} aria-label="Open air, warm welcome">
            <Sparkles size={17} aria-hidden="true" /><span>Open air<br />Warm welcome</span>
          </motion.div>
        </div>
        <motion.div className="story-image-detail image-reveal" variants={revealMask} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.16 }}>
          <Image src={chefImage} alt="The chef standing in the leafy restaurant garden" fill sizes="(max-width: 760px) 70vw, 24vw" />
          <span className="image-index">FROM THE KITCHEN</span>
        </motion.div>
      </div>
    </section>
  )
}

const experiences = [
  { number: '01', title: 'Under the canopy', text: 'White curtains, garden greens, and an unhurried table make every visit feel like a small escape.', image: gardenImage, alt: 'A white garden canopy overlooking a lawn dining area', direction: 'left' },
  { number: '02', title: 'An evening at the table', text: 'Warm light, a thoughtfully set table, and room to linger over good food and conversation.', image: '/images/dining-room.png', alt: 'A warmly lit dining room with a candlelit table set for guests', direction: 'right' },
]

export function ExperienceSection() {
  return (
    <section className="experience-section section-pad" id="experience" aria-labelledby="experience-title">
      <div className="experience-heading page-shell">
        <motion.p className="eyebrow eyebrow-dark" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow-line" /> More than a meal</motion.p>
        <motion.h2 id="experience-title" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>Made for the<br /><em>moments between.</em></motion.h2>
      </div>
      <div className="experience-list page-shell">
        {experiences.map((item) => (
          <article className={`experience-row experience-${item.direction}`} key={item.number}>
            <motion.div className="experience-image image-reveal" variants={item.direction === 'left' ? revealFromLeft : revealFromRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 54vw" />
              <span className="image-index">SEREIN / {item.number}</span>
            </motion.div>
            <motion.div className="experience-copy" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }}>
              <span className="experience-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a className="text-link text-link-dark" href="#reservations">Find your seat <ArrowUpRight size={15} aria-hidden="true" /></a>
            </motion.div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function ChefSection() {
  const reduceMotion = useReducedMotion()
  const portraitRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: portraitRef, offset: ['start end', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 24, reduceMotion ? 0 : -24])

  return (
    <section className="chef-section" id="chef" aria-labelledby="chef-title">
      <motion.div ref={portraitRef} className="chef-portrait image-reveal" variants={revealMask} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} style={{ y: portraitY }}>
        <Image src={chefImage} alt="The restaurant chef standing by the garden bar" fill sizes="(max-width: 760px) 100vw, 45vw" />
      </motion.div>
      <div className="chef-shade" aria-hidden="true" />
      <div className="chef-copy page-shell">
        <motion.p className="eyebrow" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow-line" /> From the kitchen</motion.p>
        <motion.h2 id="chef-title" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.08 }}>Good food feels<br />even better <em>outside.</em></motion.h2>
        <motion.div className="chef-byline" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.16 }}>
          <span className="chef-rule" />
          <p><strong>Our chef</strong><span>The garden kitchen</span></p>
        </motion.div>
        <motion.p className="chef-note" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.22 }}>Thoughtful cooking, a warm welcome, and a table set just for you.</motion.p>
      </div>
      <span className="chef-side-note" aria-hidden="true">FROM THE KITCHEN TO THE GARDEN</span>
    </section>
  )
}
