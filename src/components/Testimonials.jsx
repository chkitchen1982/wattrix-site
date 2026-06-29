const quotes = [
  {
    text: 'Seit der Übernahme durch Wattrix läuft unser Park spürbar stabiler — und die Direktvermarktung bringt messbar mehr Erlös. Endlich ein Partner, der Technik und Markt versteht.',
    name: 'M. Brandt',
    role: 'Geschäftsführer, Helios Energie GmbH',
    metric: '+6,8 %',
    metricLabel: 'Mehrerlös p. a.',
  },
  {
    text: 'Das monatliche Reporting ist transparent und nachvollziehbar. Wir wissen jederzeit, wie unsere Anlage performt — ohne uns selbst kümmern zu müssen.',
    name: 'A. Keller',
    role: 'Asset Manager, SonnenInvest AG',
    metric: '99,5 %',
    metricLabel: 'Verfügbarkeit',
  },
  {
    text: 'Die Bündelung im virtuellen Kraftwerk hat uns Zugang zu Märkten verschafft, die für uns allein nie erreichbar gewesen wären. Professionell von A bis Z.',
    name: 'T. Vogt',
    role: 'Betreiber, NordWind Park KG',
    metric: '320 GWh',
    metricLabel: 'im VPP gehandelt',
  },
  {
    text: 'Mit der Batterievermarktung über Wattrix erschließen wir Regelenergie- und Flexibilitätserlöse, die wir vorher schlicht liegen gelassen haben.',
    name: 'S. Hofmann',
    role: 'Projektleiterin, TerraSol Portfolio',
    metric: '+12 %',
    metricLabel: 'Erlös aus Flexibilität',
  },
  {
    text: 'Über das von Wattrix strukturierte PPA haben wir uns langfristige, planbare Erlöse gesichert — ein entscheidender Schritt nach Ende der EEG-Förderung.',
    name: 'R. Lehmann',
    role: 'CFO, GreenGrid Energy',
    metric: '15 Jahre',
    metricLabel: 'PPA-Laufzeit',
  },
  {
    text: 'Das Onboarding war reibungslos, der Ansprechpartner immer erreichbar. Bei einer Störung waren wir innerhalb von Stunden wieder am Netz.',
    name: 'C. Bauer',
    role: 'Betriebsleiter, Helios Energie GmbH',
    metric: '< 24 h',
    metricLabel: 'Reaktionszeit',
  },
  {
    text: 'Durch präzise Prognosen und konsequentes Bilanzkreismanagement sind unsere Ausgleichsenergiekosten deutlich gesunken. Das rechnet sich.',
    name: 'J. Frei',
    role: 'Asset Manager, SonnenInvest AG',
    metric: '−18 %',
    metricLabel: 'Ausgleichsenergiekosten',
  },
]

function Quote({ q }) {
  return (
    <figure className="quote">
      <div className="quote__metric">
        <span className="quote__metric-val">{q.metric}</span>
        <span className="quote__metric-label">{q.metricLabel}</span>
      </div>
      <blockquote>“{q.text}”</blockquote>
      <figcaption>
        <span className="quote__avatar" aria-hidden="true">{q.name.split(' ').pop()[0]}</span>
        <span>
          <strong>{q.name}</strong>
          <small>{q.role}</small>
        </span>
      </figcaption>
    </figure>
  )
}

export default function Testimonials({ withHead = true }) {
  return (
    <section className="section testimonials" id="testimonials">
      {withHead && (
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Referenzen</p>
            <h2>Was Anlagenbetreiber über uns sagen</h2>
            <p className="section__sub">
              Über 180 MWp installierte Leistung in der EU vertrauen auf die
              Betriebsführung und Vermarktung durch Wattrix.
            </p>
          </div>
        </div>
      )}
      <div className="marquee" aria-label="Kundenstimmen">
        <div className="marquee__track">
          {quotes.map((q, i) => <Quote key={'a' + i} q={q} />)}
          {quotes.map((q, i) => <Quote key={'b' + i} q={q} />)}
        </div>
      </div>
    </section>
  )
}
