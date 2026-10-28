import { useEffect, useRef, useState } from 'react'

const links = [
  { href: '#top', label: 'Overview', id: 'top' },
  { href: '#about', label: 'About', id: 'about' },
  { href: '#features', label: 'Platform', id: 'features' },
  { href: '#participation', label: 'Membership', id: 'participation' },
  { href: '#why', label: 'Why us', id: 'why' },
  { href: '#how', label: 'How it works', id: 'how' },
  { href: '#faq', label: 'FAQ', id: 'faq' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const [footerOffset, setFooterOffset] = useState(0)
  const sidebarRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 40)

      const footer = document.querySelector('.footer') as HTMLElement | null
      const sidebar = sidebarRef.current
      if (!footer || !sidebar) {
        setFooterOffset(0)
        return
      }

      const sidebarHeight = sidebar.offsetHeight
      const footerTop = footer.getBoundingClientRect().top
      const gap = 28
      // Natural fixed center bottom edge
      const naturalBottom = window.innerHeight / 2 + sidebarHeight / 2
      if (footerTop < naturalBottom + gap) {
        setFooterOffset(naturalBottom + gap - footerTop)
      } else {
        setFooterOffset(0)
      }
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    const sectionIds = links.map((l) => l.id)
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 },
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  const nav = (
    <nav className="side-nav" aria-label="Primary">
      <ul className="side-nav-list">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className={`side-nav-link${active === l.id ? ' is-active' : ''}`}
              onClick={close}
            >
              <span className="side-nav-dot" />
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )

  return (
    <>
      <header className={`header${scrolled || open ? ' is-scrolled' : ' is-top'}`}>
        <div className="container header-inner">
          <a href="#top" className="logo" onClick={close}>
            <img src="/logo-mark.png" alt="" className="logo-mark" />
            <span className="logo-text">
              <span className="logo-name">
                Remote<span>Elite</span>
              </span>
              <span className="logo-tag">Expert Diagnostic Imaging. Anywhere.</span>
            </span>
          </a>

          <div className="header-actions">
            <a href="#demo" className="btn btn-primary btn-nav">
              Book a demo
            </a>
            <button
              type="button"
              className={`menu-toggle${open ? ' is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Persistent left sidebar (desktop) — stops above footer */}
      <aside
        ref={sidebarRef}
        className="sidebar-left"
        aria-label="Section navigation"
        style={{ transform: `translateY(calc(-50% - ${footerOffset}px))` }}
      >
        {nav}
      </aside>

      {/* Mobile drawer from left */}
      <button
        type="button"
        className={`sidebar-backdrop${open ? ' is-open' : ''}`}
        aria-label="Close menu"
        onClick={close}
      />
      <aside className={`sidebar-drawer${open ? ' is-open' : ''}`} aria-label="Mobile menu">
        <div className="sidebar-head">
          <p className="sidebar-title">Menu</p>
          <button type="button" className="sidebar-close" onClick={close} aria-label="Close">
            <span />
          </button>
        </div>
        {nav}
        <a href="#demo" className="btn btn-primary sidebar-cta" onClick={close}>
          Book a demo
        </a>
      </aside>
    </>
  )
}
