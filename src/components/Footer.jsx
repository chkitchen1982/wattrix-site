export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#/"><img className="footer__logo" src="logo-white.svg" alt="Wattrix Operations AG" width="190" height="51" /></a>
          <p>Betriebsführung, Direktvermarktung und unabhängiger Stromhandel für erneuerbare Energien — gebündelt im virtuellen Kraftwerk.</p>
        </div>
        <div className="footer__col">
          <h4>Leistungen</h4>
          <a href="#/leistungen/betriebsfuehrung">Technische Betriebsführung</a>
          <a href="#/leistungen/direktvermarktung">Direktvermarktung</a>
          <a href="#/leistungen/stromhandel-vpp">Stromhandel &amp; VPP</a>
          <a href="#/leistungen/ppa">PPA &amp; Grünstrom</a>
          <a href="#/leistungen/reporting">Reporting &amp; Abrechnung</a>
          <a href="#/leistungen/verwaltung">Kaufmännische Verwaltung</a>
        </div>
        <div className="footer__col">
          <h4>Angebot &amp; Technologie</h4>
          <a href="#/ki">Energie AI</a>
          <a href="#/anlagentypen">Anlagentypen</a>
          <a href="#/pakete">Pakete &amp; Preise</a>
          <a href="#/referenzen">Referenzen</a>
        </div>
        <div className="footer__col">
          <h4>Unternehmen</h4>
          <a href="#/ueber-uns">Über uns</a>
          <a href="#/team">Team Members</a>
          <a href="#/nachhaltigkeit">Nachhaltigkeit</a>
          <a href="#/karriere">Karriere</a>
          <a href="#/aktuelles">Aktuelles &amp; Insights</a>
          <a href="#/faq">FAQ</a>
          <a href="#/kontakt">Kontakt</a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Wattrix Operations AG · Bahnhofstrasse 21, 6300 Zug</span>
        <span className="footer__legal"><a href="#/impressum">Impressum</a> · <a href="#/datenschutz">Datenschutz</a></span>
      </div>
    </footer>
  )
}
