export default function About({ withHead = true }) {
  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="about__text">
          {withHead && <p className="eyebrow">Über uns</p>}
          {withHead && <h2>Unabhängig, technisch tief, kaufmännisch klar.</h2>}
          <p>
            Die <strong>Wattrix Operations AG</strong> mit Sitz in Zug ist ein
            unabhängiger Asset-Manager und Stromhändler für erneuerbare Energien
            in Deutschland und der Schweiz. Wir verbinden ingenieurtechnisches
            Know-how mit Markt- und Handelskompetenz.
          </p>
          <p>
            Unser Anspruch: Anlagenbetreiber sollen sich auf ihre Investition
            verlassen können — wir kümmern uns um Technik, Vermarktung und Handel.
            Über unser virtuelles Kraftwerk (VPP) bündeln wir die Erzeugung vieler
            dezentraler Anlagen und vermarkten den Strom unabhängig an den
            Spot- und Intraday-Märkten.
          </p>
          <p>
            Von Zug aus betreuen wir Portfolios aus erneuerbaren Energien —
            Photovoltaik, Wind, Batteriespeicher und Biogas — entlang der
            gesamten Wertschöpfungskette: technische Betriebsführung,
            Direktvermarktung mit Bilanzkreismanagement und Redispatch 2.0,
            unabhängiger Stromhandel sowie PPA- und Grünstromvermarktung. Jede
            Kilowattstunde wird überwacht, optimal vermarktet und transparent
            abgerechnet — ohne Bindung an Hersteller oder Energieversorger.
          </p>
          <ul className="about__list">
            <li><strong>Herstellerunabhängig</strong> — wir handeln allein in Ihrem Interesse</li>
            <li><strong>End-to-End</strong> — Betriebsführung, Direktvermarktung, Handel &amp; PPA aus einer Hand</li>
            <li><strong>VPP-Aggregation</strong> — Spot-, Intraday- &amp; Regelenergieerlöse aus Flexibilität</li>
            <li><strong>Datengetrieben</strong> — 24/7-Monitoring, Fahrplanoptimierung &amp; nachvollziehbares Reporting</li>
          </ul>
        </div>
        <aside className="about__aside">
          <img className="about__img" src="img/dashboard.svg" alt="Wattrix Monitoring-Dashboard" width="480" height="340" />
          <div className="about__card">
            <h3>Wattrix Operations AG</h3>
            <dl className="about__facts">
              <div><dt>Sitz</dt><dd>Bahnhofstrasse 21, 6300 Zug, Schweiz</dd></div>
              <div><dt>Rechtsform</dt><dd>Aktiengesellschaft (AG)</dd></div>
              <div><dt>Verwaltungsrat</dt><dd>Sarita Pejin</dd></div>
              <div><dt>Leistungen</dt><dd>Betriebsführung, Direktvermarktung, Stromhandel (VPP) &amp; PPA</dd></div>
              <div><dt>Märkte</dt><dd>EPEX Spot &amp; Intraday, Regelenergie · DE &amp; CH</dd></div>
              <div><dt>Ansatz</dt><dd>Herstellerunabhängig &amp; datengetrieben</dd></div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  )
}
