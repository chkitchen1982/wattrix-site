import Hero from '../components/Hero.jsx'
import Logos from '../components/Logos.jsx'
import ServicesTeaser from '../components/ServicesTeaser.jsx'
import EnergySources from '../components/EnergySources.jsx'
import AIHighlight from '../components/AIHighlight.jsx'
import Stats from '../components/Stats.jsx'
import InsightsTeaser from '../components/InsightsTeaser.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'

const promos = [
  { tag: 'Leistungen', title: 'Ein Partner für Betrieb, Vermarktung & Handel', href: '#/leistungen' },
  { tag: 'Energie AI', title: 'KI im Kern jeder Entscheidung', href: '#/ki' },
  { tag: 'Karriere', title: 'Gestalten Sie die Energiewende mit uns', href: '#/karriere' },
]

function Promos() {
  return (
    <section className="section">
      <div className="container">
        <div className="promos">
          {promos.map(p => (
            <a className="promo" href={p.href} key={p.title}>
              <span className="promo__tag">{p.tag}</span>
              <span className="promo__title">{p.title}</span>
              <span className="promo__arrow" aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Logos />
      <Reveal><Promos /></Reveal>
      <Reveal><ServicesTeaser /></Reveal>
      <Reveal><EnergySources withHead compact /></Reveal>
      <AIHighlight />
      <Reveal><Stats /></Reveal>
      <Reveal><InsightsTeaser limit={3} /></Reveal>
      <Reveal><CTASection /></Reveal>
    </>
  )
}
