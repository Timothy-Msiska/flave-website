export const motionConfig = {
  spring: {
    gentle: { type: 'spring' as const, stiffness: 100, damping: 20 },
    standard: { type: 'spring' as const, stiffness: 180, damping: 22 },
    energetic: { type: 'spring' as const, stiffness: 260, damping: 18 },
  },
  duration: {
    fast: 0.25,
    normal: 0.45,
    slow: 0.7,
    cinematic: 1.1,
  },
  stagger: {
    small: 0.06,
    normal: 0.1,
    large: 0.15,
  },
} as const

export const revealUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: motionConfig.duration.slow, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export const revealMask = {
  hidden: { clipPath: 'inset(0 0 100% 0)', scale: 1.04 },
  visible: {
    clipPath: 'inset(0 0 0% 0)',
    scale: 1,
    transition: { duration: motionConfig.duration.cinematic, ease: [0.22, 1, 0.36, 1] as const },
  },
}
