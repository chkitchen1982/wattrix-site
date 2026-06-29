import PageHeader from '../components/PageHeader.jsx'
import CTASection from '../components/CTASection.jsx'
import EnergySources from '../components/EnergySources.jsx'
import Reveal from '../components/Reveal.jsx'
import { serviceById } from '../data/services.js'
import { topicsFor } from '../data/topics.js'

export default function ServiceDetail({ id }) {
  const s = serviceById(id)
  if (!s) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', padding: '3rem 0' }}>
          <p className="eyebrow">Leistung</p>
          <h1>Leistung nicht gefunden</h1>
          <a className="btn" href="#/leistungen">Alle Leistungen</a>
        </div>
      </section>
    )
  }

  const path = `/leistungen/${s.id}`
  const topics = topicsFor(s.id)

  return (
    <>
      <PageHeader eyebrow="Leistungen" title={s.title} lead={s.intro} path={path} />

      <section className="section">
        <div className="container detail__grid">
          <div className="detail__main">
            <h2>So funktioniert’s</h2>
            <ol className="detail__steps">
              {s.how.map((h, i) => (
                <li key={h.title}>
                  <span className="detail__step-n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="detail__aside">
            <div className="detail__card">
              <span className="detail__icon" aria-hidden="true">{s.icon}</span>
              <h3>Ihre Vorteile</h3>
              <ul className="detail__benefits">
                {s.benefits.map(b => <li key={b}>{b}</li>)}
              </ul>
              <a className="btn btn--block" href="#/kontakt">Beratung anfragen</a>
            </div>
          </aside>
        </div>
      </section>

      {topics.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">Themen im Detail</p>
              <h2>{s.title} — vertieft</h2>
              <p className="section__sub">Tauchen Sie tiefer in die einzelnen Bausteine dieser Leistung ein.</p>
            </div>
            <div className="teaser">
              {topics.map(t => (
                <a className="teaser__item" href={`#/leistungen/${s.id}/${t.id}`} key={t.id}>
                  <span className="teaser__icon" aria-hidden="true">›</span>
                  <span className="teaser__body">
                    <strong>{t.title}</strong>
                    <span>{t.intro}</span>
                  </span>
                  <span className="teaser__arrow" aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {s.id === 'betriebsfuehrung' && (
        <Reveal><EnergySources withHead /></Reveal>
      )}

      <Reveal><CTASection /></Reveal>
    </>
  )
}
