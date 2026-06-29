const plans = [
  {
    name: 'Basis',
    tagline: 'Technische Betriebsführung',
    price: '8',
    unit: '€ / kWp p. a.',
    note: 'ab, zzgl. individueller Leistungen',
    features: [
      '24/7-Monitoring & Alarmierung',
      'Wartungs- & Störungsmanagement',
      'Monatliches Performance-Reporting',
      'Behörden- & Meldewesen',
    ],
    cta: 'Anfragen',
    featured: false,
  },
  {
    name: 'Plus',
    tagline: 'Betrieb + Direktvermarktung',
    price: '12',
    unit: '€ / kWp p. a.',
    note: 'ab, inkl. Marktprämien-Management',
    features: [
      'Alle Leistungen aus Basis',
      'Direktvermarktung an der EPEX',
      'Marktprämien- & Erlösoptimierung',
      'Prognose- & Fahrplanmanagement',
    ],
    cta: 'Beratung anfragen',
    featured: true,
  },
  {
    name: 'Pro',
    tagline: 'Full-Service + Stromhandel',
    price: 'ab 0,03',
    unit: '€ / kWp aus Stromhandel',
    note: 'Erlösbasierte Marge aus dem Stromweiterverkauf — Betrieb & Vermarktung inklusive',
    features: [
      'Alle Leistungen aus Plus',
      'VPP-Aggregation & Spot-/Intraday-Handel',
      'Regelenergie- & Flexibilitätsvermarktung',
      'Kaufmännische Komplettverwaltung',
    ],
    cta: 'Angebot anfordern',
    featured: false,
    pro: true,
  },
  {
    name: 'AI Enhanced',
    tagline: 'Pro + volle Energie-AI-Optimierung',
    price: 'Individuell',
    unit: 'erfolgsbasiert',
    note: 'Maximaler Erlös durch Energie AI',
    features: [
      'Alle Leistungen aus Pro',
      'KI-Prognosen & algorithmischer Handel',
      'Predictive Maintenance & Anomalieerkennung',
      'Multi-Market-Optimierung in Echtzeit',
    ],
    cta: 'Angebot anfordern',
    featured: false,
    ai: true,
  },
]

export default function Pricing({ withHead = true }) {
  return (
    <section className="section section--alt" id="pricing">
      <div className="container">
        {withHead && (
          <div className="section__head">
            <p className="eyebrow">Pakete</p>
            <h2>Transparente Modelle — vom Monitoring bis zum Handel</h2>
            <p className="section__sub">
              Wählen Sie das passende Leistungspaket. Alle Modelle sind modular
              kombinierbar und werden individuell auf Ihre Anlage zugeschnitten.
            </p>
          </div>
        )}
        <div className="plans">
          {plans.map(p => (
            <article className={`plan ${p.featured ? 'plan--featured' : ''} ${p.pro ? 'plan--pro' : ''} ${p.ai ? 'plan--ai' : ''}`} key={p.name}>
              {p.featured && <span className="plan__badge">Beliebt</span>}
              {p.ai && <span className="plan__badge plan__badge--ai">✦ Energie AI</span>}
              <h3 className="plan__name">{p.name}</h3>
              <p className="plan__tagline">{p.tagline}</p>
              <div className="plan__price">
                <span className="plan__amount">{p.price}</span>
                <span className="plan__unit">{p.unit}</span>
              </div>
              <p className="plan__note">{p.note}</p>
              <ul className="plan__features">
                {p.features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <a className={`btn ${p.ai ? 'btn--light' : p.featured ? '' : 'btn--ghost'} btn--block`} href="#/kontakt">{p.cta}</a>
            </article>
          ))}
        </div>
        <p className="plans__foot">
          Preise verstehen sich als Richtwerte und variieren mit Anlagengröße,
          Standort und Leistungsumfang. Gerne erstellen wir Ihnen ein
          individuelles Angebot.
        </p>
      </div>
    </section>
  )
}
