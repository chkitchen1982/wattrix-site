export default function Highlight() {
  return (
    <section className="section section--alt highlight" id="vpp">
      <div className="container highlight__grid">
        <div className="highlight__media">
          <img src="img/vpp-network.svg" alt="Virtuelles Kraftwerk: vernetzte Erzeuger und Verbraucher" width="460" height="360" />
        </div>
        <div className="highlight__text">
          <p className="eyebrow">Virtuelles Kraftwerk</p>
          <h2>Die Kraft der Vielen — gebündelt zu Marktmacht.</h2>
          <p>
            Eine einzelne Anlage hat an den Strommärkten kaum Gewicht. In unserem
            virtuellen Kraftwerk vernetzen wir hunderte dezentrale Erzeuger —
            Photovoltaik, Wind, Batteriespeicher und flexible Verbraucher — und
            steuern sie wie ein einziges Kraftwerk. Diese gebündelte Leistung
            vermarkten wir dort, wo der Strom am meisten wert ist, und stabilisieren
            zugleich das Netz.
          </p>
          <ul className="highlight__list">
            <li>
              <strong>Spot- &amp; Intraday-Handel</strong>
              <span>Vollautomatisierter 24/7-Handel an den europäischen Strommärkten — wir verkaufen Ihren Strom dann, wenn die Preise am höchsten sind.</span>
            </li>
            <li>
              <strong>Regelenergie &amp; Batterievermarktung</strong>
              <span>Speicher und steuerbare Lasten stellen Systemdienstleistungen bereit und erschließen Erlöse aus Flexibilität und Regelleistung.</span>
            </li>
            <li>
              <strong>Prognose, Fahrplan &amp; Bilanzkreis</strong>
              <span>KI-gestützte Erzeugungs- und Preisprognosen minimieren Ausgleichsenergiekosten — inklusive vollständigem Bilanzkreismanagement.</span>
            </li>
          </ul>
          <a className="btn" href="#/kontakt">Anlage ins VPP aufnehmen</a>
        </div>
      </div>
    </section>
  )
}
