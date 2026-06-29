import PageHeader from '../components/PageHeader.jsx'
import EnergySources from '../components/EnergySources.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Anlagentypen() {
  return (
    <>
      <PageHeader
        path="/anlagentypen"
        eyebrow="Anlagentypen"
        title="Erneuerbare Energie in all ihren Formen"
        lead="Wir sind technologieoffen: Photovoltaik, Wind, Batteriespeicher und flexible Erzeuger betreuen und vermarkten wir unter einem Dach — und bündeln sie im virtuellen Kraftwerk."
      />
      <EnergySources withHead={false} />
      <Reveal><CTASection secondary={['Zur KI-Plattform', '#/ki']} /></Reveal>
    </>
  )
}
