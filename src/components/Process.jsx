const steps = [
  { n: '01', title: 'Analyse & Audit', text: 'Wir prüfen Anlage, Verträge und historische Ertragsdaten, bewerten den technischen Zustand und identifizieren konkretes Optimierungspotenzial — kostenlos und unverbindlich.' },
  { n: '02', title: 'Onboarding', text: 'Wir binden Ihre Anlage an unser Monitoring an, übernehmen bestehende Verträge und richten Direktvermarktung sowie VPP-Aggregation ein. Sie erhalten Ihren persönlichen Ansprechpartner.' },
  { n: '03', title: 'Betrieb & Vermarktung', text: 'Rund-um-die-Uhr-Überwachung, vorausschauende Wartung und Vermarktung Ihres Stroms zu optimalen Preisen — an Spot-, Intraday- und Regelenergiemärkten.' },
  { n: '04', title: 'Reporting & Optimierung', text: 'Sie erhalten transparente Monatsberichte mit allen Kennzahlen. Wir optimieren kontinuierlich Ertrag und Verfügbarkeit über die gesamte Laufzeit.' },
]

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Ablauf</p>
          <h2>In vier Schritten zur sorgenfreien Anlage</h2>
          <p className="section__sub">
            Vom ersten Gespräch bis zum laufenden Betrieb begleiten wir Sie mit
            einem klar strukturierten, transparenten Prozess — ohne Überraschungen.
          </p>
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
  )
}
