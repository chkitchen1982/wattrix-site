import { insights } from '../data/content.js'

export default function InsightsTeaser({ withHead = true, limit }) {
  const items = limit ? insights.slice(0, limit) : insights
  return (
    <section className="section" id="insights">
      <div className="container">
        {withHead && (
          <div className="section__head">
            <p className="eyebrow">Aktuelles</p>
            <h2>Insights aus dem Energiemarkt</h2>
            <p className="section__sub">
              Marktkommentare, Wissen und Einordnungen — damit Sie verstehen,
              was Ihre Erlöse bewegt.
            </p>
          </div>
        )}
        <div className="articles">
          {items.map(a => (
            <a className="article" href={`#/aktuelles/${a.slug}`} key={a.slug}>
              <div className="article__meta">
                <span className="article__tag">{a.tag}</span>
                <span className="article__date">{a.date}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
              <span className="article__more">Weiterlesen →</span>
            </a>
          ))}
        </div>
        {limit && (
          <div className="section__cta">
            <a className="btn btn--ghost" href="#/aktuelles">Alle Beiträge</a>
          </div>
        )}
      </div>
    </section>
  )
}
