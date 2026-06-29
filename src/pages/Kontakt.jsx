import PageHeader from '../components/PageHeader.jsx'
import Contact from '../components/Contact.jsx'

export default function Kontakt() {
  return (
    <>
      <PageHeader
        path="/kontakt"
        eyebrow="Kontakt"
        title="Lassen Sie Ihre Anlage rechnen"
        lead="Senden Sie uns ein paar Eckdaten zu Ihrer Anlage — wir melden uns innerhalb von 24 Stunden mit einer ersten Einschätzung."
      />
      <Contact withHead={false} />
    </>
  )
}
