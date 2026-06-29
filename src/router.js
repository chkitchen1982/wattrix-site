import { useState, useEffect } from 'react'

function parse() {
  const h = window.location.hash.replace(/^#/, '')
  if (!h || h === '/') return '/'
  return h.startsWith('/') ? h.replace(/\/+$/, '') || '/' : '/'
}

// Minimal dependency-free hash router.
export function useRoute() {
  const [route, setRoute] = useState(parse)

  useEffect(() => {
    const onChange = () => {
      setRoute(parse())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onChange)

    // Clicking a link to the page you're already on does not fire hashchange,
    // so handle it explicitly: scroll back to the top.
    const onClick = e => {
      const a = e.target.closest && e.target.closest('a[href^="#/"]')
      if (!a) return
      const target = a.getAttribute('href').slice(1).replace(/\/+$/, '') || '/'
      if (target === parse()) window.scrollTo({ top: 0, behavior: 'auto' })
    }
    document.addEventListener('click', onClick)

    return () => {
      window.removeEventListener('hashchange', onChange)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return route
}

export function navigate(to) {
  window.location.hash = to
}
