const features = [
  { icon: '🔮', title: 'KI-Prognosen', text: 'Machine-Learning-Modelle prognostizieren Erzeugung und Strompreise auf Viertelstundenbasis.' },
  { icon: '🤖', title: 'Algorithmischer Handel', text: 'Autonome Handelsalgorithmen agieren 24/7 an Spot- und Intraday-Märkten — sekundenschnell.' },
  { icon: '🛰️', title: 'Predictive Maintenance', text: 'Anomalie­erkennung auf Sensordaten meldet Defekte, bevor sie zum Ausfall werden.' },
  { icon: '⚙️', title: 'Portfolio-Optimierung', text: 'KI optimiert Fahrpläne und Speichereinsatz über das gesamte virtuelle Kraftwerk.' },
]

export default function AIHighlight() {
  return (
    <section className="ai" id="ki">
      <div className="container ai__inner">
        <div className="ai__head">
          <p className="eyebrow eyebrow--light">Energie AI</p>
          <h2>KI im Kern jeder Entscheidung</h2>
          <p>
            Hinter jeder vermarkteten Kilowattstunde steht künstliche Intelligenz:
            Unsere Plattform prognostiziert, handelt und optimiert in Echtzeit —
            datengetrieben statt nach Bauchgefühl. So holen wir mehr aus jeder Anlage.
          </p>
          <a className="btn btn--light" href="#/ki">Wie unsere KI arbeitet</a>
        </div>
        <div className="ai__grid">
          {features.map(f => (
            <div className="ai__feature" key={f.title}>
              <span className="ai__icon" aria-hidden="true">{f.icon}</span>
              <strong>{f.title}</strong>
              <span>{f.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
