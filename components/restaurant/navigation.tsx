'use client'

import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motionConfig } from '@/lib/motion-config'

const links = [
  { label: 'Our story', href: '#story' },
  { label: 'The menu', href: '#menu' },
  { label: 'The space', href: '#experience' },
  { label: 'Journal', href: '#gallery' },
]

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#story')
  const { scrollY } = useScroll()
  const background = useTransform(scrollY, [0, 88], ['rgba(255, 255, 255, 0.84)', 'rgba(255, 255, 255, 0.97)'])
  const blur = useTransform(scrollY, [0, 88], ['blur(0px)', 'blur(14px)'])
  const border = useTransform(scrollY, [0, 88], ['rgba(23,23,23,0)', 'rgba(23,23,23,0.12)'])

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null)
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActiveLink(`#${entry.target.id}`)
      }
    }, { rootMargin: '-35% 0px -55% 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <motion.header className="site-header" style={{ backgroundColor: background, backdropFilter: blur, borderColor: border }}>
      <div className="nav-inner">
        <a className="wordmark" href="#top" aria-label="Flave Café & Bistro home" onClick={closeMenu}>
          <img className="wordmark-image" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8738-m0c9sC7DSCGl0INy9OjogeDlPaUBfT.jpeg" alt="" />
          <span className="wordmark-type">FLAVE CAFÉ<small>CAFÉ &amp; BISTRO</small></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a
              className="nav-link"
              href={link.href}
              key={link.href}
              onClick={() => setActiveLink(link.href)}
            >
              {link.label}
              {activeLink === link.href && <motion.span className="nav-indicator" layoutId="nav-indicator" transition={motionConfig.spring.standard} />}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-booking" href="#reservations">Reserve a table <ArrowUpRight aria-hidden="true" size={14} /></a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={menuOpen ? 'close' : 'open'} initial={{ rotate: -45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 45, opacity: 0 }} transition={{ duration: 0.18 }}>
                {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <div className="mobile-nav-links">
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => { setActiveLink(link.href); closeMenu() }}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * motionConfig.stagger.normal, ...motionConfig.spring.gentle }}
                >
                  <span>0{index + 1}</span>{link.label}<ArrowUpRight size={18} aria-hidden="true" />
                </motion.a>
              ))}
              <motion.a className="mobile-booking" href="#reservations" onClick={closeMenu} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...motionConfig.spring.gentle }}>
                Reserve a table <ArrowUpRight size={16} aria-hidden="true" />
              </motion.a>
            </div>
            <p className="mobile-nav-note">Breakfast, lunch &amp; something<br />for the evening.</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
