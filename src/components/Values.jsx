import { values } from '../data/content.js'

export default function Values() {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Werte</p>
          <h2>Wofür wir stehen</h2>
        </div>
        <div className="values">
          {values.map(v => (
            <article className="value" key={v.title}>
              <span className="value__icon" aria-hidden="true">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
