import PageHeader from '../components/PageHeader.jsx'

export default function Impressum() {
  return (
    <>
      <PageHeader path="/impressum" eyebrow="Impressum" title="Impressum" />
      <section className="section legal">
        <div className="container legal__single">
          <h3>Angaben gemäss Schweizer Recht</h3>
          <p>
            <strong>Wattrix Operations AG</strong><br />
            Bahnhofstrasse 21<br />
            6300 Zug<br />
            Schweiz
          </p>
          <dl className="legal__facts">
            <div><dt>Rechtsform</dt><dd>Aktiengesellschaft (AG)</dd></div>
            <div><dt>Handelsregister-Nr.</dt><dd>CH-170.3.052.628-0</dd></div>
            <div><dt>Verwaltungsrat</dt><dd>Sarita Pejin</dd></div>
            <div><dt>E-Mail</dt><dd>info@wattrix.ch</dd></div>
            <div><dt>Telefon</dt><dd>+41 41 000 00 00</dd></div>
          </dl>
          <h3>Haftungsausschluss</h3>
          <p>
            Die Inhalte dieser Website wurden mit grösster Sorgfalt erstellt. Für
            die Richtigkeit, Vollständigkeit und Aktualität der Inhalte übernehmen
            wir jedoch keine Gewähr. Für Inhalte externer Links sind ausschliesslich
            deren Betreiber verantwortlich.
          </p>
          <p className="legal__back"><a href="#/">← Zurück zur Startseite</a></p>
        </div>
      </section>
    </>
  )
}
