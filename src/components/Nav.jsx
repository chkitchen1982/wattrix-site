import { useState, useEffect } from 'react'
import { services } from '../data/services.js'

const nav = [
  { label: 'Energie AI', href: '#/ki', match: '/ki', highlight: true },
  {
    label: 'Leistungen', href: '#/leistungen', match: '/leistungen',
    children: services.map(s => ({ label: s.title, href: `#/leistungen/${s.id}` })),
  },
  { label: 'Pakete & Preise', href: '#/pakete', match: '/pakete' },
  { label: 'Referenzen', href: '#/referenzen', match: '/referenzen' },
  {
    label: 'Unternehmen', href: '#/unternehmen', match: '/unternehmen',
    children: [
      { label: 'Über uns', href: '#/ueber-uns' },
      { label: 'Team Members', href: '#/team' },
      { label: 'Nachhaltigkeit', href: '#/nachhaltigkeit' },
      { label: 'Karriere', href: '#/karriere' },
    ],
  },
  { label: 'Aktuelles', href: '#/aktuelles', match: '/aktuelles' },
  { label: 'FAQ', href: '#/faq', match: '/faq' },
]

const isActive = (route, match) => route === match || route.startsWith(match + '/')

export default function Nav({ route = '/' }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [route])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <a className="brand" href="#/" aria-label="Wattrix Operations AG — Startseite" onClick={close}>
          <img className="brand__logo" src="logo-color.svg" alt="Wattrix Operations AG" width="178" height="48" />
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {nav.map(item =>
            item.children ? (
              <div className="nav__group" key={item.label}>
                <a href={item.href} className={`nav__top ${isActive(route, item.match) ? 'is-active' : ''}`} onClick={close}>
                  {item.label}<span className="nav__caret" aria-hidden="true">▾</span>
                </a>
                <div className="nav__dropdown">
                  {item.children.map(c => (
                    <a key={c.href + c.label} href={c.href} className={c.sub ? 'is-sub' : ''} onClick={close}>{c.label}</a>
                  ))}
                </div>
              </div>
            ) : item.highlight ? (
              <a key={item.href} href={item.href} className={`nav__ai ${isActive(route, item.match) ? 'is-active' : ''}`} onClick={close}>
                <span className="nav__ai-spark" aria-hidden="true">✦</span>
                {item.label}
              </a>
            ) : (
              <a key={item.href} href={item.href} className={isActive(route, item.match) ? 'is-active' : ''} onClick={close}>{item.label}</a>
            )
          )}
          <a className="btn btn--sm" href="#/kontakt" onClick={close}>Beratung anfragen</a>
        </nav>

        <button className="nav__burger" aria-label="Menü" onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
