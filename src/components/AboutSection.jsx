import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import campaignImg from '../assets/about-campaign.jpg'
import './AboutSection.css'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const stageRef = useRef(null)
  const mediaRef = useRef(null)
  const imgRef = useRef(null)
  const leftWordRef = useRef(null)
  const rightWordRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const media = mediaRef.current
    const img = imgRef.current
    const leftWord = leftWordRef.current
    const rightWord = rightWordRef.current
    if (!section || !stage || !media || !img || !leftWord || !rightWord) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReduced) {
      gsap.set(img, { scale: 1 })
      return
    }

    const ctx = gsap.context(() => {
      const headingWords = headingRef.current?.querySelectorAll(
        '.ms-about-heading-word',
      )
      if (headingWords?.length) {
        gsap.from(headingWords, {
          y: 36,
          opacity: 0,
          duration: 1,
          stagger: 0.16,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        })
      }

      gsap.from([leftWord, rightWord], {
        opacity: 0,
        y: 16,
        duration: 0.95,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: stage,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })

      if (bodyRef.current) {
        const bodyItems = bodyRef.current.children
        gsap.from(bodyItems, {
          y: 22,
          opacity: 0,
          duration: 0.95,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bodyRef.current,
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        })
      }

      const mm = gsap.matchMedia()
      const addStageScrub = (query, { startW, endW, startR, xDist, start, end, pin }) => {
        mm.add(query, () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pin ? section : stage,
              start,
              end,
              pin: Boolean(pin),
              pinSpacing: Boolean(pin),
              anticipatePin: pin ? 1 : 0,
              scrub: 1.5,
              invalidateOnRefresh: true,
            },
          })
          tl.fromTo(
            media,
            { width: startW, borderRadius: startR },
            { width: endW, borderRadius: '5px', ease: 'sine.inOut' },
            0,
          ).fromTo(img, { scale: 1.05 }, { scale: 1, ease: 'sine.inOut' }, 0)

          if (xDist) {
            tl.fromTo(leftWord, { x: 0 }, { x: -xDist, ease: 'sine.inOut' }, 0)
              .fromTo(rightWord, { x: 0 }, { x: xDist, ease: 'sine.inOut' }, 0)
          }
        })
      }

      addStageScrub('(min-width: 992px)', {
        startW: '32%',
        endW: '46%',
        startR: '18px',
        xDist: 18,
        start: 'top 76px',
        end: '+=900',
        pin: true,
      })
      addStageScrub('(min-width: 768px) and (max-width: 991px)', {
        startW: '40%',
        endW: '50%',
        startR: '16px',
        xDist: 8,
        start: 'top 76px',
        end: '+=750',
        pin: true,
      })
      addStageScrub('(max-width: 767px)', {
        startW: '88%',
        endW: '100%',
        startR: '12px',
        xDist: 0,
        start: 'top 88%',
        end: 'bottom 30%',
        pin: false,
      })
    }, sectionRef)

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      window.cancelAnimationFrame(rafId)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="ms-about-sec ms-container"
      aria-label="About MindShift"
    >
      <h2 ref={headingRef} className="ms-about-heading">
        <span className="ms-about-heading-word">ABOUT</span>
        <span className="ms-about-heading-word">MINDSHIFT</span>
      </h2>

      <div ref={stageRef} className="ms-about-stage">
        <span ref={leftWordRef} className="ms-about-side ms-about-side--left">
          INSIGHTFUL
        </span>

        <div ref={mediaRef} className="ms-about-media">
          <img
            ref={imgRef}
            src={campaignImg}
            alt="MindShift luxury hospitality campaign"
            className="ms-about-img"
          />
        </div>

        <span ref={rightWordRef} className="ms-about-side ms-about-side--right">
          INTEGRATED
        </span>
      </div>

      <div ref={bodyRef} className="ms-about-body">
        <p className="ms-about-desc">
          We are an Insightful Integrated Outreach agency specialising in luxury
          hospitality.
        </p>
        <p className="ms-about-desc">
          Since 2011, we have helped leading brands shape perceptions, create
          meaningful connections and build lasting impressions through strategy,
          creativity and communication.
        </p>
        <p className="ms-about-tagline">
          SHIFTING PERSPECTIVES. CREATING IMPACT.
        </p>
        <a href="#work" className="ms-sec-link ms-about-cta">
          EXPLORE MORE ↗
        </a>
      </div>
    </section>
  )
}
