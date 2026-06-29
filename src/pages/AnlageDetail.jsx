import PageHeader from '../components/PageHeader.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import { anlageById } from '../data/content.js'

export default function AnlageDetail({ id }) {
  const a = anlageById(id)
  if (!a) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', padding: '3rem 0' }}>
          <p className="eyebrow">Anlagentyp</p>
          <h1>Anlagentyp nicht gefunden</h1>
          <a className="btn" href="#/anlagentypen">Alle Anlagentypen</a>
        </div>
      </section>
    )
  }

  const path = `/anlagentypen/${a.id}`

  return (
    <>
      <PageHeader eyebrow="Anlagentypen" title={a.title} lead={a.intro} path={path} />

      <section className="section">
        <div className="container detail__grid">
          <div className="detail__main">
            {a.body.map((p, i) => <p key={i} className="prose">{p}</p>)}
          </div>
          <aside className="detail__aside">
            <div className="detail__card">
              <span className="detail__icon" aria-hidden="true">{a.icon}</span>
              <h3>Auf einen Blick</h3>
              <ul className="detail__benefits">
                {a.bullets.map(b => <li key={b}>{b}</li>)}
              </ul>
              <a className="btn btn--block" href="#/kontakt">Beratung anfragen</a>
              <a className="detail__up" href="#/anlagentypen">↑ Alle Anlagentypen</a>
            </div>
          </aside>
        </div>
      </section>

      <Reveal><CTASection secondary={['Unsere Leistungen', '#/leistungen']} /></Reveal>
    </>
  )
}
