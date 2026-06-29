import PageHeader from '../components/PageHeader.jsx'
import Services from '../components/Services.jsx'
import Highlight from '../components/Highlight.jsx'
import Process from '../components/Process.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Leistungen() {
  return (
    <>
      <PageHeader
        path="/leistungen"
        eyebrow="Leistungen"
        title="Betriebsführung, Vermarktung und Stromhandel — aus einer Hand"
        lead="Wir betreuen Ihre Erneuerbaren-Anlage über den gesamten Lebenszyklus: technisch, kaufmännisch und am Markt. Alle Leistungen sind modular kombinierbar."
      />
      <Services withHead={false} />
      <Reveal><Highlight /></Reveal>
      <Reveal><Process /></Reveal>
      <Reveal><CTASection secondary={['Pakete & Preise', '#/pakete']} /></Reveal>
    </>
  )
}
