import { useEffect, useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#features', label: 'Platform' },
  { href: '#participation', label: 'Membership' },
  { href: '#why', label: 'Why us' },
  { href: '#how', label: 'How it works' },
  { href: '#faq', label: 'FAQ' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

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
              <span className="logo-tag">Expert MRI Scanning. Anywhere.</span>
            </span>
          </a>

          <nav className="nav" aria-label="Primary">
            {links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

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

      <nav className={`mobile-nav${open ? ' is-open' : ''}`} aria-label="Mobile">
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={close}>
            {l.label}
          </a>
        ))}
        <a
          href="#demo"
          className="btn btn-primary"
          onClick={close}
          style={{ marginTop: '1rem', alignSelf: 'flex-start' }}
        >
          Book a demo
        </a>
      </nav>
    </>
  )
}
