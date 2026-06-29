const partners = [
  'Helios Energie GmbH',
  'NordWind Park KG',
  'SonnenInvest AG',
  'GreenGrid Energy',
  'TerraSol Portfolio',
  'Alpenwatt AG',
  'Aurora Solarpark GmbH',
  'WindKraft Nord KG',
]

const verbaende = [
  'BSW-Solar',
  'Bundesverband WindEnergie',
  'bne — Neue Energiewirtschaft',
  'BVES — Energiespeicher',
  'Fachverband Biogas',
  'Swissolar',
  'AEE Suisse',
  'SolarPower Europe',
  'WindEurope',
]

const items = [...partners, ...verbaende]

export default function Logos() {
  return (
    <section className="logos">
      <div className="container">
        <p className="logos__label">Vertraut von Anlagenbetreibern &amp; Erzeugern in der EU · Mitglied führender Branchenverbände</p>
      </div>
      <div className="marquee marquee--logos" aria-label="Partner und Branchenverbände">
        <div className="marquee__track">
          {items.map((p, i) => <span className="logos__item" key={'a' + i}>{p}</span>)}
          {items.map((p, i) => <span className="logos__item" key={'b' + i}>{p}</span>)}
        </div>
      </div>
    </section>
  )
}
