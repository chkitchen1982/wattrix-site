import { trail } from '../data/site.js'

export default function Breadcrumbs({ path }) {
  const items = trail(path)
  return (
    <nav className="crumbs" aria-label="Brotkrumen">
      {items.map((n, i) => {
        const last = i === items.length - 1
        return (
          <span className="crumbs__item" key={n.path}>
            {last ? (
              <span aria-current="page">{n.label}</span>
            ) : (
              <a href={`#${n.path}`}>{n.label}</a>
            )}
            {!last && <span className="crumbs__sep" aria-hidden="true">/</span>}
          </span>
        )
      })}
    </nav>
  )
}
