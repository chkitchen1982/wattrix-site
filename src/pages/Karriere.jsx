import PageHeader from '../components/PageHeader.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import { jobs } from '../data/content.js'

const perks = [
  { icon: '🚀', title: 'Sinnvolle Arbeit', text: 'Sie beschleunigen die Energiewende — mit jedem Modell, jedem Trade, jeder betreuten Anlage.' },
  { icon: '🧠', title: 'Tech & KI im Zentrum', text: 'Arbeiten Sie mit moderner Datenplattform, ML-Prognosen und algorithmischem Handel.' },
  { icon: '🌍', title: 'Flexibel & remote', text: 'Flexible Arbeitszeiten und Remote-Optionen in DE & CH. Ergebnis zählt, nicht Anwesenheit.' },
  { icon: '📈', title: 'Wachstum', text: 'Flache Hierarchien, schnelle Verantwortung und ein Unternehmen, das wächst.' },
]

export default function Karriere() {
  return (
    <>
      <PageHeader
        path="/karriere"
        eyebrow="Karriere"
        title="Gestalten Sie die Energiewende mit uns"
        lead="Wir suchen Menschen, die Technik, Märkte und Daten verbinden wollen. Werden Sie Teil eines unabhängigen Teams an der Schnittstelle von Energie und KI."
      />

      <section className="section">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Warum Wattrix</p>
            <h2>Was Sie bei uns erwartet</h2>
          </div>
          <div className="values">
            {perks.map(p => (
              <article className="value" key={p.title}>
                <span className="value__icon" aria-hidden="true">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Offene Stellen</p>
            <h2>Aktuelle Positionen</h2>
          </div>
          <ul className="jobs">
            {jobs.map(j => (
              <li className="job" key={j.title}>
                <div className="job__main">
                  <strong>{j.title}</strong>
                  <span className="job__tags">
                    <span>{j.area}</span><span>{j.location}</span><span>{j.type}</span>
                  </span>
                </div>
                <a className="btn btn--sm" href="#/kontakt">Bewerben</a>
              </li>
            ))}
          </ul>
          <p className="jobs__foot">
            Keine passende Stelle dabei? Wir freuen uns über Ihre Initiativbewerbung an{' '}
            <a href="mailto:info@wattrix.ch">info@wattrix.ch</a>.
          </p>
        </div>
      </section>

      <Reveal><CTASection title="Lust, mit uns zu arbeiten?" text="Schicken Sie uns Ihre Bewerbung oder ein paar Zeilen zu sich — wir melden uns." primary={['Jetzt bewerben', '#/kontakt']} secondary={null} /></Reveal>
    </>
  )
}
