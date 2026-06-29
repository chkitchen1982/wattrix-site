import PageHeader from '../components/PageHeader.jsx'
import InsightsTeaser from '../components/InsightsTeaser.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Aktuelles() {
  return (
    <>
      <PageHeader
        path="/aktuelles"
        eyebrow="Aktuelles"
        title="Insights aus dem Energiemarkt"
        lead="Marktkommentare, Wissen und Einordnungen zu Direktvermarktung, Stromhandel, VPP und KI — damit Sie verstehen, was Ihre Erlöse bewegt."
      />
      <InsightsTeaser withHead={false} />
      <Reveal><CTASection title="Immer auf dem Laufenden bleiben." text="Sprechen Sie mit uns über Markttrends und was sie für Ihre Anlage bedeuten." secondary={['Zur KI-Plattform', '#/ki']} /></Reveal>
    </>
  )
}
