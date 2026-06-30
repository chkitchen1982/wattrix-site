import PageHeader from '../components/PageHeader.jsx'
import Stats from '../components/Stats.jsx'
import Testimonials from '../components/Testimonials.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Referenzen() {
  return (
    <>
      <PageHeader
        path="/referenzen"
        eyebrow="Referenzen"
        title="Was Anlagenbetreiber über uns sagen"
        lead="Anlagenbetreiber in der EU setzen für die Betriebsführung und Vermarktung ihrer Anlagen auf Wattrix."
      />
      <Stats />
      <Reveal><Testimonials withHead={false} /></Reveal>
      <Reveal><CTASection title="Werden Sie unsere nächste Referenz." secondary={['Pakete ansehen', '#/pakete']} /></Reveal>
    </>
  )
}
