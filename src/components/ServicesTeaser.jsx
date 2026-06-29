import { services } from '../data/services.js'

export default function ServicesTeaser() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Leistungen</p>
          <h2>Ein Partner entlang der gesamten Wertschöpfungskette</h2>
          <p className="section__sub">
            Von der technischen Betriebsführung über die Direktvermarktung bis zum
            unabhängigen Stromhandel und PPA — alle Leistungen aus einer Hand.
          </p>
        </div>
        <div className="teaser">
          {services.map(s => (
            <a className={`teaser__item ${s.featured ? 'teaser__item--featured' : ''}`} href="#/leistungen" key={s.id}>
              <span className="teaser__icon" aria-hidden="true">{s.icon}</span>
              <span className="teaser__body">
                <strong>{s.title}</strong>
                <span>{s.short}</span>
              </span>
              <span className="teaser__arrow" aria-hidden="true">→</span>
            </a>
          ))}
        </div>
        <div className="section__cta">
          <a className="btn" href="#/leistungen">Alle Leistungen im Detail</a>
        </div>
      </div>
    </section>
  )
}
