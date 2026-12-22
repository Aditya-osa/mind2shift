import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { SOCIAL_REELS } from '../data/homeSectionsData.js'

const SPRING_TRANSITION = { type: 'spring', bounce: 0.4, duration: 0.8 }

export default function InstagramSection() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current)
  }, [])

  function handleToastClick() {
    navigator.clipboard?.writeText('@mindshiftinteractive').catch(() => {})
    setCopied(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), 4100)
  }

  return (
    <section
      id="perspectives"
      className="ms-sec ms-container"
      aria-label="From Our Social World"
    >
      <div className="ms-sec-head">
        <div className="ms-sec-head-copy">
          <span className="ms-sec-eyebrow">FROM OUR SOCIAL WORLD</span>
          <h2 className="ms-sec-title">A closer look at what moves us.</h2>
          <p className="ms-sec-desc">
            Ideas, inspirations and visual stories from the world of
            hospitality and beyond.
          </p>
        </div>

        <motion.button
          type="button"
          layout
          transition={SPRING_TRANSITION}
          className={`ms-ig-toast ${copied ? 'is-copied' : ''}`}
          onClick={handleToastClick}
          aria-live="polite"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="copied"
                className="ms-ig-toast-content"
                initial={{ opacity: 0, scale: 1.15, filter: 'blur(3px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.92, filter: 'blur(3px)' }}
                transition={SPRING_TRANSITION}
              >
                <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                  <path
                    d="M16 8c0 4.418-3.582 8-8 8s-8-3.582-8-8 3.582-8 8-8 8 3.582 8 8Zm-4.981-1.494a.82.82 0 0 0-.12-1.116.82.82 0 0 0-1.118.104L6.741 9.21l-.975-.976a.8.8 0 0 0-1.132 1.132l1.6 1.6a.82.82 0 0 0 1.185-.06l3.6-4.4Z"
                    fill="currentColor"
                  />
                </svg>
                <span>@mindshiftinteractive copied</span>
              </motion.span>
            ) : (
              <motion.span
                key="default"
                className="ms-ig-toast-content"
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(3px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(3px)' }}
                transition={SPRING_TRANSITION}
              >
                <span>FOLLOW OUR JOURNEY ↗</span>
              </motion.span>
            )}
          </AnimatePresence>

          {copied && (
            <motion.span
              className="ms-ig-toast-progress"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 4, ease: 'linear' }}
            />
          )}
        </motion.button>
      </div>

      <div className="ms-ig-grid">
        {SOCIAL_REELS.map((reel, idx) => (
          <motion.a
            key={reel.id}
            href={reel.href}
            target="_blank"
            rel="noreferrer"
            className="ms-ig-card"
            aria-label={reel.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.6,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img src={reel.image} alt={reel.label} loading="lazy" />
            <div className="ms-ig-play" aria-hidden="true">
              <span className="ms-ig-play-btn">▶</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
