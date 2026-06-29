import PageHeader from '../components/PageHeader.jsx'
import About from '../components/About.jsx'
import Values from '../components/Values.jsx'
import Timeline from '../components/Timeline.jsx'
import Process from '../components/Process.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'

export default function UeberUns() {
  return (
    <>
      <PageHeader
        path="/ueber-uns"
        eyebrow="Über uns"
        title="Unabhängig, technisch tief, kaufmännisch klar"
        lead="Die Wattrix Operations AG mit Sitz in Zug ist ein unabhängiger Asset-Manager und Stromhändler für erneuerbare Energien in Deutschland und der Schweiz."
      />
      <About withHead={false} />
      <Reveal><Values /></Reveal>
      <Reveal><Timeline /></Reveal>
      <Reveal><Process /></Reveal>
      <Reveal><CTASection secondary={['Referenzen', '#/referenzen']} /></Reveal>
    </>
  )
}
