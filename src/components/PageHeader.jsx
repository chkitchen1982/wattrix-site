import Breadcrumbs from './Breadcrumbs.jsx'

export default function PageHeader({ eyebrow, title, lead, path }) {
  return (
    <header className="pagehead">
      <div className="pagehead__bg" aria-hidden="true" />
      <div className="container pagehead__inner">
        {path ? (
          <Breadcrumbs path={path} />
        ) : (
          <nav className="crumbs" aria-label="Brotkrumen">
            <span className="crumbs__item"><a href="#/">Start</a><span className="crumbs__sep" aria-hidden="true">/</span></span>
            <span className="crumbs__item"><span aria-current="page">{eyebrow}</span></span>
          </nav>
        )}
        <h1>{title}</h1>
        {lead && <p className="pagehead__lead">{lead}</p>}
      </div>
    </header>
  )
}
