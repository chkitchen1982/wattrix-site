export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow" />
      </div>
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow">Unabhängiger Asset-Manager &amp; Stromhändler · Schweiz</p>
          <h1 className="hero__title">
            Mehr Erlös aus Ihren<br />
            <span className="grad">Erneuerbaren</span> — sicher, sauber, planbar.
          </h1>
          <p className="hero__lead">
            Die Wattrix Operations AG verbindet technische Betriebsführung,
            Direktvermarktung und unabhängigen Stromhandel in einem virtuellen
            Kraftwerk. Wir überwachen, vermarkten und handeln Ihren Strom an den
            europäischen Märkten — herstellerunabhängig und transparent abgerechnet.
          </p>
          <div className="hero__cta">
            <a className="btn" href="#/kontakt">Kostenlose Erstberatung</a>
            <a className="btn btn--ghost" href="#/leistungen">Leistungen ansehen</a>
          </div>
          <ul className="hero__badges">
            <li>✓ VPP-Aggregation &amp; Spotmarkt-Handel</li>
            <li>✓ Reaktion &lt; 24 h bei Störungen</li>
            <li>✓ Herstellerunabhängig &amp; transparent</li>
          </ul>
        </div>
        <div className="hero__media">
          <img src="img/hero-solar.svg" alt="Solarpark mit virtuellem Kraftwerk" width="520" height="440" />
        </div>
      </div>
    </section>
  )
}
