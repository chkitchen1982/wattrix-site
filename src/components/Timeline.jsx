import { milestones } from '../data/content.js'

export default function Timeline() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Meilensteine</p>
          <h2>Unser Weg</h2>
        </div>
        <ol className="timeline">
          {milestones.map(m => (
            <li className="timeline__item" key={m.year}>
              <span className="timeline__year">{m.year}</span>
              <div className="timeline__body">
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
