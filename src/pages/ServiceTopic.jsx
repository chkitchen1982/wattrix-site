import PageHeader from '../components/PageHeader.jsx'
import SubNav from '../components/SubNav.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import { serviceById } from '../data/services.js'
import { findTopic, topicsFor } from '../data/topics.js'

export default function ServiceTopic({ serviceId, topicId }) {
  const service = serviceById(serviceId)
  const topic = service && findTopic(serviceId, topicId)
  if (!service || !topic) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', padding: '3rem 0' }}>
          <p className="eyebrow">Thema</p>
          <h1>Thema nicht gefunden</h1>
          <a className="btn" href="#/leistungen">Alle Leistungen</a>
        </div>
      </section>
    )
  }

  const path = `/leistungen/${serviceId}/${topicId}`
  const siblings = topicsFor(serviceId).map(t => ({ label: t.title, path: `/leistungen/${serviceId}/${t.id}` }))

  return (
    <>
      <PageHeader eyebrow={service.title} title={topic.title} lead={topic.intro} path={path} />
      <SubNav items={siblings} current={path} label={`Themen: ${service.title}`} />

      <section className="section">
        <div className="container detail__grid">
          <div className="detail__main">
            {topic.body.map((p, i) => <p key={i} className="prose">{p}</p>)}
          </div>
          <aside className="detail__aside">
            <div className="detail__card">
              <span className="detail__icon" aria-hidden="true">{service.icon}</span>
              <h3>Auf einen Blick</h3>
              <ul className="detail__benefits">
                {topic.bullets.map(b => <li key={b}>{b}</li>)}
              </ul>
              <a className="btn btn--block" href="#/kontakt">Beratung anfragen</a>
              <a className="detail__up" href={`#/leistungen/${serviceId}`}>↑ Zur Übersicht {service.title}</a>
            </div>
          </aside>
        </div>
      </section>

      <Reveal><CTASection secondary={['Alle Leistungen', '#/leistungen']} /></Reveal>
    </>
  )
}
