import PageHeader from '../components/PageHeader.jsx'
import FAQ from '../components/FAQ.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Faq() {
  return (
    <>
      <PageHeader
        path="/faq"
        eyebrow="FAQ"
        title="Häufige Fragen"
        lead="Die wichtigsten Antworten rund um Betriebsführung, Direktvermarktung und Stromhandel."
      />
      <FAQ withHead={false} />
      <Reveal><CTASection title="Ihre Frage ist nicht dabei?" text="Schreiben Sie uns — wir antworten persönlich und in der Regel innerhalb eines Werktags." secondary={null} /></Reveal>
    </>
  )
}
