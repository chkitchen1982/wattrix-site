const quotes = [
  {
    text: 'Seit der Übernahme durch Wattrix läuft unser Park stabiler, und die Direktvermarktung bringt bessere Erlöse. Ein Partner, der Technik und Markt zusammen denkt.',
    name: 'M. B.',
    role: 'Geschäftsführung, Solarpark Süddeutschland',
    tag: 'Direktvermarktung',
  },
  {
    text: 'Das monatliche Reporting ist transparent und nachvollziehbar. Wir wissen jederzeit, wie unsere Anlage läuft — ohne uns selbst darum kümmern zu müssen.',
    name: 'A. K.',
    role: 'Asset Management, PV-Portfolio',
    tag: 'Reporting',
  },
  {
    text: 'Die Bündelung im virtuellen Kraftwerk verschafft uns Zugang zu Märkten, die für uns allein kaum erreichbar wären. Durchweg professionell.',
    name: 'T. V.',
    role: 'Betreiber, Onshore-Windpark',
    tag: 'Virtuelles Kraftwerk',
  },
  {
    text: 'Mit der Batterievermarktung über Wattrix erschließen wir Flexibilitäts- und Regelenergieerlöse, die zuvor ungenutzt blieben.',
    name: 'S. H.',
    role: 'Projektleitung, Freiflächenanlage',
    tag: 'Batterievermarktung',
  },
  {
    text: 'Über ein von Wattrix strukturiertes PPA haben wir uns langfristig planbare Erlöse gesichert — ein wichtiger Schritt nach Ende der Förderung.',
    name: 'R. L.',
    role: 'Kaufmännische Leitung, Energieportfolio',
    tag: 'PPA',
  },
  {
    text: 'Das Onboarding verlief reibungslos, der Ansprechpartner war stets erreichbar. Bei einer Störung waren wir zügig wieder am Netz.',
    name: 'C. B.',
    role: 'Betriebsleitung, Solarpark',
    tag: 'Service',
  },
  {
    text: 'Durch präzise Prognosen und konsequentes Bilanzkreismanagement sind unsere Ausgleichsenergiekosten gesunken.',
    name: 'J. F.',
    role: 'Asset Management, PV-Portfolio',
    tag: 'Bilanzkreismanagement',
  },
]

function Quote({ q }) {
  return (
    <figure className="quote">
      {q.tag && <span className="quote__tag">{q.tag}</span>}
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
              Anlagenbetreiber in der EU setzen für die Betriebsführung und
              Vermarktung ihrer Anlagen auf Wattrix.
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
