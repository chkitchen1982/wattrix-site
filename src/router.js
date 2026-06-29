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
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function navigate(to) {
  window.location.hash = to
}
