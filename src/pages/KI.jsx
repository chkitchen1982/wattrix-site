import PageHeader from '../components/PageHeader.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'

const capabilities = [
  {
    icon: '🔮',
    title: 'KI-gestützte Prognosen',
    text: 'Selbstlernende Modelle prognostizieren Erzeugung, Last und Strompreise auf Viertelstundenbasis. Wetterdaten, Satellitenbilder und historische Muster fließen kontinuierlich ein — die Genauigkeit verbessert sich mit jeder Stunde.',
  },
  {
    icon: '🤖',
    title: 'Algorithmischer Handel',
    text: 'Autonome Handelsalgorithmen agieren rund um die Uhr an Spot-, Intraday- und Regelenergiemärkten. Sie reagieren in Sekunden auf Preissignale und verkaufen Ihren Strom dann, wenn er am meisten wert ist.',
  },
  {
    icon: '🛰️',
    title: 'Predictive Maintenance',
    text: 'Anomalieerkennung auf Sensor- und Ertragsdaten identifiziert beginnende Defekte, bevor sie zum Ausfall führen. Wartung wird planbar — ungeplante Stillstände sinken.',
  },
  {
    icon: '⚙️',
    title: 'Portfolio- & Fahrplanoptimierung',
    text: 'Über das gesamte virtuelle Kraftwerk optimiert die KI Fahrpläne, Speichereinsatz und Vermarktung gleichzeitig — für den maximalen Deckungsbeitrag des Gesamtportfolios.',
  },
  {
    icon: '🧮',
    title: 'Bilanzkreis-Optimierung',
    text: 'Präzise Prognosen minimieren Prognosefehler und damit teure Ausgleichsenergie. Die KI balanciert Ihren Bilanzkreis dynamisch aus.',
  },
  {
    icon: '🔒',
    title: 'Mensch + Maschine',
    text: 'Die KI liefert die Geschwindigkeit, unsere Energy-Trader das Urteilsvermögen. Kritische Entscheidungen bleiben unter menschlicher Kontrolle — überwacht und nachvollziehbar.',
  },
]

const steps = [
  { n: '01', title: 'Daten', text: 'Erzeugungs-, Wetter-, Markt- und Sensordaten fließen in Echtzeit in die Plattform.' },
  { n: '02', title: 'Prognose', text: 'ML-Modelle prognostizieren Erzeugung und Preise und bewerten Handelschancen.' },
  { n: '03', title: 'Aktion', text: 'Algorithmen handeln, optimieren Fahrpläne und alarmieren bei Anomalien — automatisiert.' },
  { n: '04', title: 'Lernen', text: 'Jedes Ergebnis fließt zurück ins Modell. Die Plattform wird kontinuierlich besser.' },
]

export default function KI() {
  return (
    <>
      <PageHeader
        path="/ki"
        eyebrow="Energie AI"
        title="Energie AI — Künstliche Intelligenz für maximale Erlöse"
        lead="Energie AI ist die KI-Plattform hinter unseren Leistungen. Sie prognostiziert, handelt, optimiert und überwacht — rund um die Uhr, datengetrieben und lernfähig."
      />

      <section className="section">
        <div className="container">
          <div className="cards cards--3">
            {capabilities.map(c => (
              <article className="card" key={c.title}>
                <div className="card__icon" aria-hidden="true">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">So arbeitet unsere KI</p>
            <h2>Ein lernender Kreislauf aus Daten, Prognose und Aktion</h2>
          </div>
          <ol className="steps">
            {steps.map(s => (
              <li className="step" key={s.n}>
                <span className="step__n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="stats">
        <div className="container stats__grid">
          <div className="stat"><div className="stat__value">96<span>+ %</span></div><div className="stat__label">Prognosegüte (Day-Ahead)</div></div>
          <div className="stat"><div className="stat__value">24<span>/7</span></div><div className="stat__label">automatisierter Handel</div></div>
          <div className="stat"><div className="stat__value">&lt;1<span>s</span></div><div className="stat__label">Reaktion auf Preissignale</div></div>
          <div className="stat"><div className="stat__value">−18<span>%</span></div><div className="stat__label">Ausgleichsenergiekosten</div></div>
        </div>
      </section>

      <Reveal><CTASection title="Lassen Sie KI für Ihre Anlage arbeiten." secondary={['Leistungen', '#/leistungen']} /></Reveal>
    </>
  )
}
