// Sibling navigation: shows the current page's level alongside its siblings,
// so the relationship within a level is always visible.
export default function SubNav({ items, current, label }) {
  if (!items || items.length === 0) return null
  return (
    <nav className="subnav" aria-label={label || 'Unterseiten'}>
      <div className="container subnav__inner">
        {items.map(it => (
          <a
            key={it.path}
            href={`#${it.path}`}
            className={`subnav__link ${it.path === current ? 'is-active' : ''}`}
          >
            {it.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
