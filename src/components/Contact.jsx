import { useState } from 'react'

export default function Contact({ withHead = true }) {
  const [sent, setSent] = useState(false)

  const onSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="section contact" id="contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          {withHead && <p className="eyebrow">Kontakt</p>}
          {withHead && <h2>Lassen Sie Ihre Anlage rechnen.</h2>}
          <p>
            Senden Sie uns ein paar Eckdaten zu Ihrer Erneuerbaren-Anlage —
            wir melden uns innerhalb von 24 Stunden mit einer ersten Einschätzung.
          </p>
          <ul className="contact__meta">
            <li><span>✉</span> info@wattrix.ch</li>
            <li><span>☎</span> +41 41 000 00 00</li>
            <li><span>⌂</span> Bahnhofstrasse 21, 6300 Zug</li>
          </ul>
        </div>

        {sent ? (
          <div className="contact__form contact__success">
            <div className="contact__check" aria-hidden="true">✓</div>
            <h3>Vielen Dank!</h3>
            <p>Ihre Anfrage ist eingegangen. Wir melden uns in Kürze.</p>
          </div>
        ) : (
          <form className="contact__form" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" required placeholder="Max Mustermann" />
            </div>
            <div className="field">
              <label htmlFor="email">E-Mail</label>
              <input id="email" name="email" type="email" required placeholder="max@firma.de" />
            </div>
            <div className="field">
              <label htmlFor="power">Anlagenleistung (kWp)</label>
              <input id="power" name="power" placeholder="z. B. 750" />
            </div>
            <div className="field">
              <label htmlFor="msg">Nachricht</label>
              <textarea id="msg" name="msg" rows="4" placeholder="Worum geht es?" />
            </div>
            <button className="btn btn--block" type="submit">Anfrage senden</button>
            <p className="contact__note">Wir behandeln Ihre Daten vertraulich. Keine Weitergabe an Dritte.</p>
          </form>
        )}
      </div>
    </section>
  )
}
