import PageHeader from '../components/PageHeader.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import { insights, insightBySlug } from '../data/content.js'

export default function ArticleDetail({ slug }) {
  const article = insightBySlug(slug)
  if (!article) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', padding: '3rem 0' }}>
          <p className="eyebrow">Aktuelles</p>
          <h1>Beitrag nicht gefunden</h1>
          <a className="btn" href="#/aktuelles">Alle Beiträge</a>
        </div>
      </section>
    )
  }

  const more = insights.filter(a => a.slug !== slug).slice(0, 3)

  return (
    <>
      <PageHeader eyebrow="Aktuelles" title={article.title} path={`/aktuelles/${slug}`} />

      <section className="section">
        <div className="container article__page">
          <div className="article__meta">
            <span className="article__tag">{article.tag}</span>
            <span className="article__date">{article.date}</span>
          </div>
          {article.body.map((p, i) => <p key={i} className="prose">{p}</p>)}
          <p className="legal__back"><a href="#/aktuelles">← Alle Beiträge</a></p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Weitere Beiträge</p>
            <h2>Das könnte Sie auch interessieren</h2>
          </div>
          <div className="articles">
            {more.map(a => (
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
        </div>
      </section>

      <Reveal><CTASection /></Reveal>
    </>
  )
}
