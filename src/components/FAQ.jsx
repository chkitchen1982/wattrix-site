import { useState } from 'react'

const faqs = [
  {
    q: 'Ab welcher Anlagengröße arbeiten Sie?',
    a: 'Wir betreuen Anlagen für erneuerbare Energien grundsätzlich ab ca. 100 kWp — von der einzelnen Gewerbedach-Photovoltaik über Freiflächen- und Windparks mit mehreren Megawatt bis hin zu Batteriespeichern und Biogasanlagen. Kleinere Anlagen sind kein Ausschlusskriterium: Über unser virtuelles Kraftwerk bündeln wir auch sie zu einem handelbaren Portfolio und verschaffen ihnen so Marktzugang, der einer Einzelanlage sonst verschlossen bliebe.',
  },
  {
    q: 'Was bedeutet Direktvermarktung konkret?',
    a: 'Statt einer festen Einspeisevergütung wird Ihr Strom direkt an der Börse (EPEX Spot & Intraday) vermarktet. Wir erstellen für jede Viertelstunde eine Erzeugungsprognose, optimieren den Fahrplan, führen Ihren Bilanzkreis und wickeln alle Redispatch-2.0-Prozesse ab. In der geförderten Direktvermarktung erhalten Sie zusätzlich die gleitende Marktprämie, die die Differenz zum anzulegenden Wert ausgleicht — Ihre Erlöse bleiben also planbar, während Sie zugleich an Marktchancen partizipieren. Für Sie entsteht dabei praktisch kein Mehraufwand.',
  },
  {
    q: 'Wie funktioniert das virtuelle Kraftwerk (VPP)?',
    a: 'Ein virtuelles Kraftwerk vernetzt viele dezentrale Erzeuger, Speicher und flexible Verbraucher digital zu einer steuerbaren Einheit. Wir aggregieren diese Anlagen, prognostizieren ihre Erzeugung und steuern sie wie ein einziges großes Kraftwerk. Die gebündelte Leistung vermarkten wir flexibel an Spot-, Intraday- und Regelenergiemärkten. So erschließen wir Erlösquellen — etwa aus Flexibilität und Regelleistung —, die einer Einzelanlage verschlossen bleiben, und stabilisieren gleichzeitig das Stromnetz.',
  },
  {
    q: 'Was ist ein PPA und lohnt sich das für mich?',
    a: 'Ein Power Purchase Agreement (PPA) ist ein direkter, langfristiger Stromabnahmevertrag zwischen Erzeuger und Abnehmer — typischerweise über 5 bis 15 Jahre. Gerade für Anlagen nach Ende der 20-jährigen EEG-Förderung schaffen PPAs planbare Erlöse und Schutz vor Preisschwankungen. Ob sich ein PPA lohnt, hängt von Anlagengröße, Erzeugungsprofil und gewünschter Risikoabsicherung ab. Wir analysieren Ihre Anlage, strukturieren den passenden Vertrag, finden einen bonitätsstarken Abnehmer und vermarkten zusätzlich die Herkunftsnachweise.',
  },
  {
    q: 'Wie läuft der Wechsel zu Wattrix ab?',
    a: 'Der Wechsel ist unkompliziert und für Sie nahezu aufwandsfrei. Im ersten Schritt analysieren wir kostenlos Ihre Anlage, Verträge und Ertragsdaten. Anschließend binden wir die Anlage an unser Monitoring an, übernehmen bestehende Verträge und richten Direktvermarktung sowie — auf Wunsch — die VPP-Aggregation ein. Bestehende Kündigungsfristen behalten wir im Blick und koordinieren den Übergang so, dass keine Vermarktungslücke entsteht. Sie erhalten von Beginn an einen festen Ansprechpartner.',
  },
  {
    q: 'Bin ich vertraglich langfristig gebunden?',
    a: 'Nein. Wir setzen auf faire, kündbare Verträge und überzeugen durch Leistung statt durch lange Bindung. Die genaue Laufzeit und Kündigungsfrist stimmen wir individuell mit Ihnen ab — bei der Direktvermarktung sind kurze Fristen üblich, bei PPAs ergibt sich die Laufzeit aus dem Vertrag selbst. Sie behalten jederzeit die Kontrolle über Ihre Anlage.',
  },
  {
    q: 'Wie schnell reagieren Sie bei Störungen?',
    a: 'Unser Leitstand überwacht Ihre Anlage rund um die Uhr und erkennt Abweichungen automatisch in Echtzeit. Bei kritischen Störungen reagieren wir innerhalb von 24 Stunden, analysieren die Ursache und koordinieren Wartung und Reparatur über unser Netzwerk geprüfter Servicepartner. Durch vorausschauende Wartung und Anomalieerkennung verhindern wir viele Ausfälle, bevor sie überhaupt entstehen.',
  },
  {
    q: 'Was ist Redispatch 2.0 und müssen wir uns darum kümmern?',
    a: 'Nein — das übernehmen wir vollständig. Redispatch 2.0 erlaubt Netzbetreibern, Anlagen ab 100 kW zur Vermeidung von Netzengpässen herunterzuregeln. Daraus entstehen Pflichten bei Stammdaten, Ist- und Planwerten sowie der Abrechnung von Ausfallarbeit. Im Rahmen der Direktvermarktung managen wir für Sie Bilanzkreis, Fahrplan und sämtliche Redispatch-2.0-Prozesse — netzdienlich, regelkonform und ohne Aufwand für Sie.',
  },
  {
    q: 'Welche Rolle spielt künstliche Intelligenz?',
    a: 'KI ist der Kern unserer Plattform Energie AI. Selbstlernende Modelle prognostizieren Erzeugung und Strompreise auf Viertelstundenbasis, autonome Algorithmen handeln rund um die Uhr an den Märkten, und Anomalieerkennung meldet technische Defekte frühzeitig. Das senkt Ausgleichsenergiekosten, hebt den Deckungsbeitrag und erhöht die Verfügbarkeit. Kritische Entscheidungen bleiben dabei stets unter menschlicher Kontrolle unserer Energy-Trader.',
  },
  {
    q: 'Wie transparent sind Reporting und Abrechnung?',
    a: 'Sie erhalten ein monatliches Performance-Reporting mit allen relevanten Kennzahlen — Verfügbarkeit, Performance Ratio, erzielte Erlöse und Abweichungen auf einen Blick. Jede erzeugte und vermarktete Kilowattstunde ist nachvollziehbar, und unsere Abrechnungen sind prüffähig aufbereitet, auch für Banken und Investoren. Es gibt keine versteckten Posten.',
  },
  {
    q: 'Wem gehören meine Anlagen- und Erzeugungsdaten?',
    a: 'Ihre Daten gehören Ihnen. Wir nutzen sie ausschließlich für Betriebsführung, Vermarktung und Reporting Ihrer Anlage und geben sie nicht an unbeteiligte Dritte weiter. Eine Weitergabe erfolgt nur dort, wo sie zur Vertragserfüllung — etwa gegenüber Netzbetreibern oder der Börse — erforderlich oder gesetzlich vorgeschrieben ist.',
  },
]

export default function FAQ({ withHead = true }) {
  const [open, setOpen] = useState(0)
  return (
    <section className="section section--alt" id="faq">
      <div className="container faq">
        {withHead && (
          <div className="section__head">
            <p className="eyebrow">FAQ</p>
            <h2>Häufige Fragen</h2>
            <p className="section__sub">
              Die wichtigsten Antworten rund um Betriebsführung, Direktvermarktung
              und Stromhandel. Ihre Frage ist nicht dabei? Schreiben Sie uns.
            </p>
          </div>
        )}
        <div className="faq__list">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={f.q}>
                <button
                  className="faq__q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <span className="faq__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                <div className="faq__a" hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            )
          })}
        </div>
        <p className="faq__cta">
          Noch Fragen offen? <a href="#/kontakt">Sprechen Sie mit unserem Team →</a>
        </p>
      </div>
    </section>
  )
}
