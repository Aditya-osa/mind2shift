import { useEffect, useState } from 'react'
import mindshiftLogo from '../assets/mindshift-logo.png'

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  {
    label: 'Work',
    href: '#work',
    dropdown: [
      { label: 'All Work', href: '#work' },
      { label: 'Launch Your Brand', href: '#brief' },
      { label: 'Reposition Your Offerings', href: '#brief' },
      { label: 'Elevate Your Presence', href: '#brief' },
      { label: 'Build Demand', href: '#brief' },
      { label: 'Commission a Film', href: '#brief' },
    ],
  },
  {
    label: 'Services',
    href: '#services',
    dropdown: [
      { label: 'Brand & Campaign Strategy', href: '#services' },
      { label: 'Digital & Social Marketing', href: '#services' },
      { label: 'Creative Design & Identity', href: '#services' },
      { label: 'Media Planning & Buying', href: '#services' },
      { label: 'Content Production', href: '#services' },
    ],
  },
  { label: 'MindShift Studios', href: '#studios' },
  { label: 'About', href: '#about' },
  {
    label: 'Perspectives',
    href: '#perspectives',
    dropdown: [
      { label: 'Articles', href: '#perspectives' },
      { label: 'Press', href: '#perspectives' },
      { label: 'Research & Reports', href: '#perspectives' },
      { label: 'Agency Updates', href: '#perspectives' },
    ],
  },
  { label: 'Careers', href: '#careers' },
]

export default function Header({ menuOpen, onToggleMenu }) {
  const [openDropdown, setOpenDropdown] = useState(null)
  const [belowHero, setBelowHero] = useState(false)

  useEffect(() => {
    function onScroll() {
      const hero = document.getElementById('heroSection')
      if (hero) {
        setBelowHero(hero.getBoundingClientRect().bottom <= 84)
      } else {
        setBelowHero(window.scrollY > window.innerHeight * 0.85)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className={`ms-header ${belowHero ? 'is-below-hero' : ''}`}>
      <div className="ms-header-inner">
        <a
          href="#top"
          className="ms-header-logo-link"
          aria-label="MindShift Interactive Home"
        >
          <img
            src={mindshiftLogo}
            alt="MindShift Interactive"
            className="ms-header-logo"
          />
        </a>

        <nav className="ms-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) =>
            item.dropdown ? (
              <div
                key={item.label}
                className="ms-nav-dropdown"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={item.href}
                  className="ms-header-link"
                  aria-expanded={openDropdown === item.label}
                  onFocus={() => setOpenDropdown(item.label)}
                >
                  {item.label}
                  <span className="ms-caret" aria-hidden="true">
                    ▾
                  </span>
                </a>
                {openDropdown === item.label && (
                  <ul className="ms-dropdown-menu">
                    {item.dropdown.map((sub) => (
                      <li key={sub.label}>
                        <a
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                        >
                          {sub.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <a key={item.label} href={item.href} className="ms-header-link">
                {item.label}
              </a>
            ),
          )}

          <a href="#contact" className="ms-header-cta">
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="ms-menu-trigger"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={onToggleMenu}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
