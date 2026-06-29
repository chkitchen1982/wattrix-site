import PageHeader from '../components/PageHeader.jsx'
import Pricing from '../components/Pricing.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Pakete() {
  return (
    <>
      <PageHeader
        path="/pakete"
        eyebrow="Pakete"
        title="Transparente Modelle — vom Monitoring bis zum Handel"
        lead="Wählen Sie das passende Leistungspaket. Alle Modelle sind modular kombinierbar und werden individuell auf Ihre Anlage zugeschnitten."
      />
      <Pricing withHead={false} />
      <Reveal><CTASection title="Unsicher, welches Paket passt?" text="Wir analysieren Ihre Anlage kostenlos und empfehlen das wirtschaftlichste Modell — unverbindlich." secondary={['Alle Leistungen', '#/leistungen']} /></Reveal>
    </>
  )
}
