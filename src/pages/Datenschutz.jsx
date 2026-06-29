import PageHeader from '../components/PageHeader.jsx'

export default function Datenschutz() {
  return (
    <>
      <PageHeader path="/datenschutz" eyebrow="Datenschutz" title="Datenschutz" />
      <section className="section legal">
        <div className="container legal__single">
          <p>
            Der Schutz Ihrer persönlichen Daten ist uns wichtig. Wir bearbeiten
            Personendaten im Einklang mit dem schweizerischen Datenschutzgesetz
            (DSG) sowie — soweit anwendbar — der EU-Datenschutz-Grundverordnung
            (DSGVO).
          </p>
          <h3>Verantwortliche Stelle</h3>
          <p>
            Wattrix Operations AG, Bahnhofstrasse 21, 6300 Zug, Schweiz —
            erreichbar unter info@wattrix.ch.
          </p>
          <h3>Welche Daten wir bearbeiten</h3>
          <ul className="legal__list">
            <li>Daten, die Sie uns über das Kontaktformular übermitteln (Name, E-Mail, Anlagendaten, Nachricht).</li>
            <li>Technische Zugriffsdaten, die Ihr Browser automatisch übermittelt (z. B. IP-Adresse, Zeitpunkt des Zugriffs).</li>
          </ul>
          <h3>Zweck der Bearbeitung</h3>
          <p>
            Wir verwenden Ihre Daten ausschliesslich zur Beantwortung Ihrer Anfrage,
            zur Erbringung unserer Leistungen sowie zum sicheren Betrieb der Website.
            Eine Weitergabe an Dritte erfolgt nur, soweit dies zur Vertragserfüllung
            erforderlich oder gesetzlich vorgeschrieben ist.
          </p>
          <h3>Ihre Rechte</h3>
          <p>
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung und
            Einschränkung der Bearbeitung Ihrer Personendaten. Wenden Sie sich
            hierzu jederzeit an info@wattrix.ch.
          </p>
          <p className="legal__note">
            Hinweis: Dieser Text ist eine allgemeine Vorlage und ersetzt keine
            individuelle Rechtsberatung.
          </p>
          <p className="legal__back"><a href="#/">← Zurück zur Startseite</a></p>
        </div>
      </section>
    </>
  )
}
