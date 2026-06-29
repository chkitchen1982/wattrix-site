import PageHeader from '../components/PageHeader.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'

const pillars = [
  { icon: '🌍', title: 'Mehr saubere Energie ins Netz', text: 'Jede optimal betriebene und vermarktete Anlage bringt mehr erneuerbaren Strom ins System. Wir steigern Ertrag und Verfügbarkeit — und damit den Beitrag zur Energiewende.' },
  { icon: '🔌', title: 'Netzdienlich durch Flexibilität', text: 'Über unser virtuelles Kraftwerk stellen wir Regelleistung bereit und stabilisieren das Netz. Flexibilität macht ein Stromsystem mit hohem Erneuerbaren-Anteil erst möglich.' },
  { icon: '♻️', title: 'Anlagen länger im Betrieb', text: 'Vorausschauende Wartung und PPA-Vermarktung verlängern die wirtschaftliche Lebensdauer von Anlagen — auch nach Ende der EEG-Förderung.' },
  { icon: '🤝', title: 'Verantwortung & Transparenz', text: 'Faire Verträge, nachvollziehbare Abrechnung und ein verantwortungsvoller Umgang mit Partnern, Flächen und Gemeinden gehören für uns zusammen.' },
]

const sdgs = [
  { code: 'SDG 7', title: 'Bezahlbare & saubere Energie' },
  { code: 'SDG 9', title: 'Industrie, Innovation & Infrastruktur' },
  { code: 'SDG 13', title: 'Maßnahmen zum Klimaschutz' },
]

export default function Nachhaltigkeit() {
  return (
    <>
      <PageHeader
        path="/nachhaltigkeit"
        eyebrow="Nachhaltigkeit"
        title="Mehr aus jeder Kilowattstunde — für Betreiber und Klima"
        lead="Nachhaltigkeit ist für uns kein Zusatz, sondern das Geschäftsmodell. Je besser eine Erneuerbaren-Anlage läuft und vermarktet wird, desto größer ihr Beitrag zur Energiewende."
      />

      <section className="section">
        <div className="container">
          <div className="cards">
            {pillars.map(p => (
              <article className="card" key={p.title}>
                <div className="card__icon" aria-hidden="true">{p.icon}</div>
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
            <p className="eyebrow">Beitrag zu den UN-Zielen</p>
            <h2>Wir zahlen auf die Sustainable Development Goals ein</h2>
          </div>
          <div className="sdgs">
            {sdgs.map(s => (
              <div className="sdg" key={s.code}>
                <span className="sdg__code">{s.code}</span>
                <span className="sdg__title">{s.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reveal><CTASection title="Lassen Sie uns gemeinsam mehr bewegen." secondary={['Über uns', '#/ueber-uns']} /></Reveal>
    </>
  )
}
