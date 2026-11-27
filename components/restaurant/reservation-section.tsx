'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { motionConfig, revealUp } from '@/lib/motion-config'

export function ReservationSection() {
  const [submittedName, setSubmittedName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const now = new Date()
  const minBookingDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    setIsSubmitting(true)
    const name = new FormData(form).get('name')?.toString().trim() || 'there'
    window.setTimeout(() => {
      setSubmittedName(name)
      setIsSubmitting(false)
    }, 650)
  }

  return (
    <section className="reservation-section" id="reservations" aria-labelledby="reservation-title">
      <div className="reservation-glow" aria-hidden="true" />
      <div className="reservation-shell page-shell">
        <div className="reservation-copy">
          <motion.p className="eyebrow" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="eyebrow-line" /> There&apos;s a place for you</motion.p>
          <motion.h2 id="reservation-title" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>A table in<br />the <em>garden.</em></motion.h2>
          <motion.p className="reservation-intro" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>Tell us when you&apos;d like to visit. We&apos;ll make room for a relaxed meal, fresh air, and good company.</motion.p>
          <motion.ul className="reservation-highlights" variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <li><span aria-hidden="true" />A leafy open-air setting</li>
            <li><span aria-hidden="true" />Thoughtful food, served with care</li>
            <li><span aria-hidden="true" />A little more time around the table</li>
          </motion.ul>
        </div>
        <motion.div className="reservation-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={motionConfig.spring.gentle}>
          <AnimatePresence mode="wait" initial={false}>
            {submittedName ? (
              <motion.div className="reservation-success" key="success" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                <motion.span className="success-mark" initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={motionConfig.spring.energetic}><Check size={24} aria-hidden="true" /></motion.span>
                <p className="eyebrow eyebrow-dark">A note for the host</p>
                <h3>Thank you, {submittedName}.</h3>
                <p>This demo isn&apos;t connected to a booking system, so your details haven&apos;t been sent to the restaurant.</p>
                <button className="text-link text-link-dark" type="button" onClick={() => setSubmittedName('')}>Make another request <ArrowUpRight size={14} aria-hidden="true" /></button>
              </motion.div>
            ) : (
              <motion.form className="reservation-form" key="form" onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="form-topline"><span className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> Find your table</span></div>
                <div className="form-grid">
                  <label className="form-field"><span>Your name</span><input name="name" autoComplete="name" placeholder="First and last name" required /></label>
                  <label className="form-field"><span>Email address</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
                  <label className="form-field"><span>Date</span><input name="date" type="date" min={minBookingDate} required /></label>
                  <label className="form-field"><span>Preferred time</span><input name="time" type="time" step={1800} required /></label>
                  <label className="form-field form-field-full"><span>Guests</span><select name="guests" defaultValue="2 guests"><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5 guests</option><option>6 guests</option><option>7 guests</option><option>8 guests</option></select></label>
                </div>
                <button className="button button-dark reservation-submit" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? <><span className="button-loader" aria-hidden="true" /> Preparing your request</> : <>Request a table <ArrowUpRight size={15} aria-hidden="true" /> </>}
                </button>
                <p className="form-footnote">This preview does not submit a live booking request.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
