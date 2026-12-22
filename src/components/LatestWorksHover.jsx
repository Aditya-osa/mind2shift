import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'

gsap.registerPlugin(ScrollTrigger)
import img2 from '../assets/image copy.png'
import img3 from '../assets/image copy 2.png'
import img4 from '../assets/image copy 3.png'
import img5 from '../assets/image copy 4.png'
import tajRishikesh1 from '../assets/taj-rishikesh-1.jpg'
import tajRishikesh2 from '../assets/taj-rishikesh-2.jpg'
import tajRishikesh3 from '../assets/taj-rishikesh-3.jpg'
import wheel3 from '../assets/wheel/wheel-3.jpg'
import wheel4 from '../assets/wheel/wheel-4.jpg'
import './LatestWorksHover.css'

const SAMPLE_HOVER_WORKS = [
  {
    id: '01',
    title: 'Taj Rishikesh Resort & Spa',
    category: 'Brand Film & Campaign',
    logo: 'TAJ RISHIKESH',
    mainImage: tajRishikesh1,
    secondaryImage1: tajRishikesh2,
    secondaryImage2: tajRishikesh3,
  },
  {
    id: '02',
    title: 'JW Marriott Golfshire',
    category: 'Integrated Launch',
    logo: 'JW MARRIOTT',
    mainImage: wheel3,
    secondaryImage1: wheel4,
    secondaryImage2: img2,
  },
  {
    id: '03',
    title: 'The Taj Mahal Palace, Mumbai',
    category: 'Editorial & Digital',
    logo: 'TAJ HOTELS',
    mainImage: img4,
    secondaryImage1: img3,
    secondaryImage2: img5,
  },
]

function ProjectHoverCard({ project }) {
  const cardRef = useRef(null)
  const mainRef = useRef(null)
  const mainImgRef = useRef(null)
  const sideRef = useRef(null)
  const logoRef = useRef(null)
  const tlRef = useRef(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    const main = mainRef.current
    const mainImg = mainImgRef.current
    const side = sideRef.current
    if (!card || !main || !mainImg || !side) return

    const sideItems = Array.from(side.querySelectorAll('.lwh-side-item'))
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.fromTo(
          card,
          { clipPath: 'inset(0% 100% 0% 0%)', x: -32, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            x: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      }

      const mm = gsap.matchMedia()

      mm.add('(min-width: 768px)', () => {
        const dur = prefersReduced ? 0 : 0.55
        const tl = gsap.timeline({ paused: true })

        tl.to(
          main,
          { width: 'calc(60% - 5px)', duration: dur, ease: 'power3.out' },
          0,
        )
          .to(
            mainImg,
            { scale: prefersReduced ? 1 : 1.04, duration: dur, ease: 'power3.out' },
            0,
          )
          .to(
            side,
            {
              width: 'calc(40% - 5px)',
              marginLeft: '10px',
              opacity: 1,
              duration: dur,
              ease: 'power3.out',
            },
            0,
          )
          .fromTo(
            sideItems,
            {
              clipPath: 'inset(0% 0% 0% 100%)',
              opacity: 0,
              scale: prefersReduced ? 1 : 1.08,
            },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              scale: 1,
              duration: dur,
              stagger: prefersReduced ? 0 : 0.06,
              ease: 'power3.out',
            },
            0.04,
          )

        if (logoRef.current) {
          tl.to(
            logoRef.current,
            { opacity: 1, duration: prefersReduced ? 0 : 0.35, ease: 'power2.out' },
            0.12,
          )
        }

        tlRef.current = tl
        return () => {
          tl.kill()
          tlRef.current = null
        }
      })
    }, cardRef)

    return () => {
      ctx.revert()
    }
  }, [])

  function handlePointerEnter() {
    if (window.innerWidth >= 768) tlRef.current?.play()
  }

  function handlePointerLeave() {
    if (window.innerWidth >= 768) tlRef.current?.reverse()
  }

  return (
    <article
      ref={cardRef}
      className={`lwh-card ${mobileOpen ? 'is-open' : ''}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={mainRef} className="lwh-main">
        <img
          ref={mainImgRef}
          src={project.mainImage}
          alt={project.title}
          className="lwh-img"
          loading="lazy"
        />
        <div className="lwh-scrim" aria-hidden="true" />

        {project.logo && (
          <span ref={logoRef} className="lwh-logo-badge" aria-hidden="true">
            {project.logo}
          </span>
        )}

        <button
          type="button"
          className="lwh-touch-btn"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? 'Hide' : '+2 Views'}
        </button>

        <div className="lwh-meta">
          <h3 className="lwh-title">{project.title}</h3>
          <span className="lwh-category">{project.category}</span>
        </div>
      </div>

      <div ref={sideRef} className="lwh-side">
        <div className="lwh-side-item">
          <img
            src={project.secondaryImage1}
            alt={`${project.title} detail 1`}
            className="lwh-img"
            loading="lazy"
          />
        </div>
        <div className="lwh-side-item">
          <img
            src={project.secondaryImage2}
            alt={`${project.title} detail 2`}
            className="lwh-img"
            loading="lazy"
          />
        </div>
      </div>
    </article>
  )
}

export default function LatestWorksHover({ projects = SAMPLE_HOVER_WORKS }) {
  return (
    <section
      id="work"
      className="lwh-sec ms-sec--dark ms-container"
      aria-label="Latest Works Showcase"
    >
      <div className="ms-sec-head">
        <div className="ms-sec-head-copy">
          <span className="ms-sec-eyebrow">SELECTED WORKS</span>
          <h2 className="ms-sec-title">The shifts we’ve created.</h2>
          <p className="ms-sec-desc">
            Every destination has a story. We bring it to life through strategic
            thinking, distinctive creative and integrated communication.
          </p>
        </div>

        <a href="#contact" className="ms-sec-link">
          VIEW ALL PROJECTS ↗
        </a>
      </div>

      <div className="lwh-list">
        {projects.map((project) => (
          <ProjectHoverCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
