import PageHeader from '../components/PageHeader.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import { childrenOf } from '../data/site.js'

const meta = {
  '/ueber-uns': { icon: '🧭', text: 'Wer wir sind, wofür wir stehen und wie wir arbeiten — der unabhängige Asset-Manager aus Zug.' },
  '/team': { icon: '👥', text: 'Die Menschen hinter Wattrix — Ihr Team an der Schnittstelle von Energie, Markt und Technologie.' },
  '/nachhaltigkeit': { icon: '🌍', text: 'Wie wir mit jeder optimal betriebenen Anlage zur Energiewende beitragen.' },
  '/karriere': { icon: '🚀', text: 'Offene Stellen und Gründe, Teil unseres Teams an der Schnittstelle von Energie und KI zu werden.' },
}

export default function Unternehmen() {
  const kids = childrenOf('/unternehmen')
  return (
    <>
      <PageHeader
        eyebrow="Unternehmen"
        title="Die Wattrix Operations AG"
        lead="Unabhängiger Asset-Manager und Stromhändler für erneuerbare Energien. Wir verbinden technische Tiefe mit Markt- und Handelskompetenz — lernen Sie unser Team und unsere Haltung kennen."
        path="/unternehmen"
      />
      <section className="section">
        <div className="container">
          <div className="cards cards--2">
            {kids.map(k => (
              <a className="card card--link" href={`#${k.path}`} key={k.path}>
                <div className="card__icon" aria-hidden="true">{meta[k.path]?.icon}</div>
                <h3>{k.label}</h3>
                <p>{meta[k.path]?.text}</p>
                <span className="card__link">Mehr erfahren →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <Reveal><CTASection secondary={['Referenzen', '#/referenzen']} /></Reveal>
    </>
  )
}
