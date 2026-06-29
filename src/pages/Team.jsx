import PageHeader from '../components/PageHeader.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import { team } from '../data/team.js'

export default function Team() {
  return (
    <>
      <PageHeader
        path="/team"
        eyebrow="Team Members"
        title="Die Menschen hinter Wattrix"
        lead="Ein Team an der Schnittstelle von Energie, Markt und Technologie — mit einem festen Ansprechpartner für jedes Anliegen."
      />

      <section className="section">
        <div className="container">
          <div className="team">
            {team.map(m => (
              <article className="member" key={m.name}>
                <img className="member__photo" src={m.photo} alt={m.name} width="160" height="160" loading="lazy" />
                <h3 className="member__name">{m.name}</h3>
                <p className="member__role">{m.role}</p>
                <p className="member__bio">{m.bio}</p>
                {m.email && (
                  <a className="member__mail" href={`mailto:${m.email}`}>{m.email}</a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <Reveal><CTASection title="Lernen Sie uns persönlich kennen." secondary={['Karriere', '#/karriere']} /></Reveal>
    </>
  )
}
