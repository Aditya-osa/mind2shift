import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCallback, useEffect, useRef, useState } from 'react'
import gateOpeningVideo from '../assets/gate-opening.mp4'
import img4 from '../assets/image copy 3.png'
import portfolioShowreelVideo from '../assets/leela-hero.mp4'
import mindshiftLogo from '../assets/mindshift-logo.png'
import wheel1 from '../assets/wheel/wheel-1.jpg'
import wheel2 from '../assets/wheel/wheel-2.jpg'
import './HeroSection.css'

gsap.registerPlugin(ScrollTrigger)

const PORTFOLIO_INTRO_MS = 1600

const HERO_PROJECTS = [
  {
    id: '01',
    title: 'The Leela Coorg Forest Sanctuary',
    location: 'Coorg, Karnataka',
    category: 'Brand Architecture & Destination Film',
    video: portfolioShowreelVideo,
    image: wheel1,
    href: '#work',
  },
  {
    id: '02',
    title: 'JW Marriott Golfshire',
    location: 'Bengaluru, Karnataka',
    category: 'Integrated Positioning & Launch',
    image: wheel2,
    href: '#work',
  },
  {
    id: '03',
    title: 'The Taj Mahal Palace',
    location: 'Mumbai, Maharashtra',
    category: 'Editorial Storytelling & Digital Presence',
    image: img4,
    href: '#work',
  },
]

export default function HeroSection() {
  const sectionRef = useRef(null)
  const introStageRef = useRef(null)
  const introOverlayRef = useRef(null)
  const introScrimRef = useRef(null)
  const gateVideoRef = useRef(null)
  const portfolioVideoRef = useRef(null)
  const portfolioTimerRef = useRef(null)
  const gateZoomTweenRef = useRef(null)
  const heroVideoRef = useRef(null)
  const introStartedRef = useRef(false)
  const gateEndedRef = useRef(false)
  const introDoneRef = useRef(false)

  const mediaRef = useRef(null)
  const slideRefs = useRef([])
  const infoRef = useRef(null)
  const prevIndexRef = useRef(0)

  const [introVisible, setIntroVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [activeIndex, setActiveIndex] = useState(0)

  const unlockScroll = useCallback(() => {
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
  }, [])

  const revealHomepageHero = useCallback(() => {
    const section = sectionRef.current
    if (!section) return

    const lines = section.querySelectorAll('.ms-hero-line')
    const eyebrow = section.querySelector('.ms-hero-eyebrow')
    const bottom = section.querySelector('.ms-hero-bottom')

    gsap
      .timeline()
      .fromTo(
        lines,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
        },
      )
      .fromTo(
        [eyebrow, bottom],
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power2.out',
        },
        0.2,
      )
  }, [])

  const finishIntro = useCallback(() => {
    if (introDoneRef.current) return
    introDoneRef.current = true
    window.clearTimeout(portfolioTimerRef.current)
    unlockScroll()
    window.scrollTo(0, 0)

    const stage = introStageRef.current
    if (!stage) {
      setIntroVisible(false)
      revealHomepageHero()
      ScrollTrigger.refresh()
      return
    }

    revealHomepageHero()

    gsap.to(stage, {
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      onComplete: () => {
        setIntroVisible(false)
        ScrollTrigger.refresh()
      },
    })
  }, [revealHomepageHero, unlockScroll])

  const startGateSequence = useCallback(() => {
    if (introStartedRef.current || introDoneRef.current) return
    introStartedRef.current = true

    const overlay = introOverlayRef.current
    const gateVideo = gateVideoRef.current

    if (overlay) {
      gsap.to(overlay, { opacity: 0, duration: 0.5, ease: 'power2.out' })
    }

    if (!gateVideo) {
      finishIntro()
      return
    }

    gateVideo.currentTime = 0
    const playPromise = gateVideo.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        finishIntro()
      })
    }

    const zoomDuration =
      Number.isFinite(gateVideo.duration) && gateVideo.duration > 2.5
        ? gateVideo.duration - 2.5
        : 3.5

    gateZoomTweenRef.current = gsap.fromTo(
      gateVideo,
      { scale: 1 },
      { scale: 1.1, duration: zoomDuration, ease: 'power2.inOut' },
    )
  }, [finishIntro])

  const handleGateEnded = useCallback(() => {
    if (gateEndedRef.current || introDoneRef.current) return
    gateEndedRef.current = true

    const gateVideo = gateVideoRef.current
    if (gateVideo && !gateVideo.paused) {
      gateVideo.pause()
    }
    const portfolioVideo = portfolioVideoRef.current

    if (!portfolioVideo) {
      finishIntro()
      return
    }

    portfolioVideo.currentTime = 0
    const playPromise = portfolioVideo.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        finishIntro()
      })
    }

    gsap
      .timeline({ delay: 0.2 })
      .fromTo(
        portfolioVideo,
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
        0,
      )
      .to(
        [gateVideo, introScrimRef.current],
        { opacity: 0, duration: 0.75, ease: 'power2.out' },
        0.15,
      )

    portfolioTimerRef.current = window.setTimeout(
      finishIntro,
      PORTFOLIO_INTRO_MS,
    )
  }, [finishIntro])

  const handleGateTimeUpdate = useCallback(() => {
    const gateVideo = gateVideoRef.current
    if (!gateVideo || gateEndedRef.current || introDoneRef.current) return
    if (
      Number.isFinite(gateVideo.duration) &&
      gateVideo.duration > 2.5 &&
      gateVideo.currentTime >= gateVideo.duration - 2.5
    ) {
      handleGateEnded()
    }
  }, [handleGateEnded])

  useEffect(() => {
    if (!introVisible) {
      unlockScroll()
      return
    }

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    let touchStartY = 0

    function onWheel(e) {
      e.preventDefault()
      e.stopImmediatePropagation()
      if (e.deltaY > 0) startGateSequence()
    }

    function onTouchStart(e) {
      touchStartY = e.touches[0]?.clientY ?? 0
    }

    function onTouchMove(e) {
      e.preventDefault()
      e.stopImmediatePropagation()
      const currentY = e.touches[0]?.clientY ?? 0
      if (touchStartY - currentY > 24) startGateSequence()
    }

    function onKeyDown(e) {
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault()
        e.stopImmediatePropagation()
        startGateSequence()
      } else if (e.key === 'Escape') {
        finishIntro()
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false, capture: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true, capture: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false, capture: true })
    window.addEventListener('keydown', onKeyDown, { capture: true })

    return () => {
      window.removeEventListener('wheel', onWheel, { capture: true })
      window.removeEventListener('touchstart', onTouchStart, { capture: true })
      window.removeEventListener('touchmove', onTouchMove, { capture: true })
      window.removeEventListener('keydown', onKeyDown, { capture: true })
      window.clearTimeout(portfolioTimerRef.current)
      gateZoomTweenRef.current?.kill()
      unlockScroll()
    }
  }, [finishIntro, introVisible, startGateSequence, unlockScroll])

  useEffect(() => {
    const section = sectionRef.current
    const media = mediaRef.current
    const introStage = introStageRef.current
    const introOverlay = introOverlayRef.current
    const portfolioVideo = portfolioVideoRef.current
    const gateVideo = gateVideoRef.current
    const introScrim = introScrimRef.current
    if (!section || !media) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const ctx = gsap.context(() => {
      slideRefs.current.forEach((slide, idx) => {
        if (!slide) return
        gsap.set(slide, {
          opacity: idx === 0 ? 1 : 0,
          zIndex: idx === 0 ? 2 : 1,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
        })
      })

      if (prefersReduced) return

      gsap.to(media, {
        yPercent: 8,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      const content = section.querySelector('.ms-hero-content')
      if (content) {
        gsap.to(content, {
          y: -60,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '70% top',
            scrub: true,
          },
        })
      }
    }, sectionRef)

    return () => {
      gsap.killTweensOf([
        introStage,
        introOverlay,
        portfolioVideo,
        gateVideo,
        introScrim,
      ])
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    const hv = heroVideoRef.current
    if (!hv) return
    if (!introVisible && activeIndex === 0) {
      hv.play().catch(() => {})
    } else if (!hv.paused) {
      hv.pause()
    }
  }, [activeIndex, introVisible])

  useEffect(() => {
    const prevIdx = prevIndexRef.current
    if (prevIdx === activeIndex) return
    prevIndexRef.current = activeIndex

    const prevSlide = slideRefs.current[prevIdx]
    const nextSlide = slideRefs.current[activeIndex]
    if (!nextSlide) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReduced) {
      if (prevSlide) gsap.set(prevSlide, { opacity: 0, zIndex: 1 })
      gsap.set(nextSlide, { opacity: 1, zIndex: 2, scale: 1 })
      return
    }

    if (prevSlide) {
      gsap.set(prevSlide, { zIndex: 1 })
      gsap.to(prevSlide, {
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    gsap.set(nextSlide, { zIndex: 2 })
    gsap.fromTo(
      nextSlide,
      { opacity: 1, clipPath: 'inset(0% 0% 0% 100%)', scale: 1.06 },
      {
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        scale: 1,
        duration: 0.85,
        ease: 'power3.out',
        overwrite: 'auto',
      },
    )

    if (infoRef.current) {
      gsap.fromTo(
        infoRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', overwrite: 'auto' },
      )
    }
  }, [activeIndex])

  const project = HERO_PROJECTS[activeIndex]
  const progressPct = ((activeIndex + 1) / HERO_PROJECTS.length) * 100

  function handlePrev() {
    setActiveIndex((i) => (i - 1 + HERO_PROJECTS.length) % HERO_PROJECTS.length)
  }

  function handleNext() {
    setActiveIndex((i) => (i + 1) % HERO_PROJECTS.length)
  }

  return (
    <section
      ref={sectionRef}
      id="heroSection"
      className="ms-hero"
      aria-label="Featured Hospitality Projects"
    >
      {introVisible && (
        <div ref={introStageRef} className="ms-intro-stage">
          <video
            ref={gateVideoRef}
            src={gateOpeningVideo}
            className="ms-intro-video ms-intro-video--gate"
            muted
            playsInline
            preload="auto"
            onTimeUpdate={handleGateTimeUpdate}
            onEnded={handleGateEnded}
            onError={finishIntro}
          />
          <video
            ref={portfolioVideoRef}
            src={portfolioShowreelVideo}
            className="ms-intro-video ms-intro-video--portfolio"
            muted
            playsInline
            preload="metadata"
            onEnded={finishIntro}
            onError={finishIntro}
          />
          <div ref={introScrimRef} className="ms-intro-scrim" aria-hidden="true" />

          <div ref={introOverlayRef} className="ms-intro-overlay">
            <img
              src={mindshiftLogo}
              alt="MindShift Interactive"
              className="ms-intro-logo"
            />
            <p className="ms-intro-tagline">
              A shift in perspective begins here.
            </p>
            <div className="ms-intro-scroll" aria-hidden="true">
              <span>SCROLL TO ENTER</span>
              <span className="ms-intro-scroll-line" />
            </div>
          </div>

          <button
            type="button"
            className="ms-intro-skip"
            onClick={finishIntro}
          >
            Skip Intro
          </button>
        </div>
      )}

      <div ref={mediaRef} className="ms-hero-media">
        {HERO_PROJECTS.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              slideRefs.current[idx] = el
            }}
            className="ms-hero-slide"
          >
            {item.video && !introVisible ? (
              <video
                ref={idx === 0 ? heroVideoRef : undefined}
                src={item.video}
                poster={item.image}
                className="ms-hero-video"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <img
                src={item.image}
                alt={`${item.title} — ${item.location}`}
                className="ms-hero-img"
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            )}
          </div>
        ))}
      </div>

      <div className="ms-hero-scrim" aria-hidden="true" />

      <div className="ms-hero-content ms-container">
        <p className="ms-hero-eyebrow">Insightful Integrated Outreach.</p>

        <h1 className="ms-hero-title">
          <span className="ms-hero-line-mask">
            <span className="ms-hero-line">Changing how the</span>
          </span>
          <span className="ms-hero-line-mask">
            <span className="ms-hero-line">world sees hospitality.</span>
          </span>
        </h1>

        <div className="ms-hero-bottom">
          <div ref={infoRef} className="ms-hero-project">
            <div className="ms-hero-project-meta">
              <span>{project.id} / 03</span>
              <span>•</span>
              <span>{project.location}</span>
            </div>
            <h2 className="ms-hero-project-title">{project.title}</h2>
            <div className="ms-hero-project-sub">
              <span>{project.category}</span>
              <a href={project.href} className="ms-hero-project-link">
                View Project ↗
              </a>
            </div>
          </div>

          <div className="ms-hero-controls">
            <div className="ms-hero-progress" aria-hidden="true">
              <div
                className="ms-hero-progress-bar"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="ms-hero-arrows">
              <button
                type="button"
                className="ms-hero-arrow"
                aria-label="Previous featured project"
                onClick={handlePrev}
              >
                ←
              </button>
              <button
                type="button"
                className="ms-hero-arrow"
                aria-label="Next featured project"
                onClick={handleNext}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="ms-hero-scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <span className="ms-hero-scroll-line" />
      </div>
    </section>
  )
}
