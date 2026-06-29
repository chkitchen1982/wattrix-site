export default function CTASection({
  title = 'Bereit, mehr aus Ihrer Anlage zu holen?',
  text = 'Senden Sie uns ein paar Eckdaten — wir melden uns innerhalb von 24 Stunden mit einer ersten, unverbindlichen Einschätzung.',
  primary = ['Kostenlose Erstberatung', '#/kontakt'],
  secondary = ['Leistungen ansehen', '#/leistungen'],
}) {
  return (
    <section className="ctaband">
      <div className="container ctaband__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="ctaband__actions">
          <a className="btn btn--light" href={primary[1]}>{primary[0]}</a>
          {secondary && <a className="btn btn--ghost-light" href={secondary[1]}>{secondary[0]}</a>}
        </div>
      </div>
    </section>
  )
}
