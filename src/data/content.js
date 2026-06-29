export const anlagen = [
  {
    id: 'photovoltaik',
    icon: '☀️',
    title: 'Photovoltaik',
    text: 'Von der Gewerbedach-Anlage bis zum Freiflächenpark: Monitoring, Wartung und Vermarktung für Solarstrom in jeder Größe.',
    facts: ['Aufdach & Freifläche', 'ab ca. 100 kWp', 'Direktvermarktung & PPA'],
    intro: 'Solarstrom ist das Rückgrat der Energiewende — und unsere Kernkompetenz. Wir betreuen und vermarkten Photovoltaikanlagen jeder Größe.',
    body: [
      'Ob Aufdachanlage auf dem Gewerbedach oder Freiflächenpark mit mehreren Megawatt: Wir übernehmen technische Betriebsführung, Monitoring und Vermarktung. Negative Mittagspreise begegnen wir mit flexibler Fahrweise und Speicherintegration.',
      'In Kombination mit Batteriespeichern und unserem virtuellen Kraftwerk holen wir auch in Zeiten hoher Solareinspeisung das Maximum aus jeder Kilowattstunde.',
    ],
    bullets: ['Aufdach & Freifläche', 'Direktvermarktung & PPA', 'Speicherintegration'],
  },
  {
    id: 'windkraft',
    icon: '💨',
    title: 'Windkraft',
    text: 'Technische und kaufmännische Betriebsführung sowie Vermarktung für Onshore-Windparks — herstellerunabhängig.',
    facts: ['Onshore-Windparks', 'Repowering-Begleitung', 'Regelenergie & Spotmarkt'],
    intro: 'Wind liefert auch dann Strom, wenn die Sonne nicht scheint. Wir betreuen Onshore-Windparks technisch und kaufmännisch — herstellerunabhängig.',
    body: [
      'Von der laufenden Betriebsführung über die Direktvermarktung bis zur Begleitung von Repowering-Projekten: Wir kennen die Besonderheiten der Windvermarktung und sichern Erlöse über Spot-, Intraday- und Regelenergiemärkte.',
      'Im virtuellen Kraftwerk ergänzt Wind die Solarerzeugung ideal und glättet das Gesamtprofil des Portfolios.',
    ],
    bullets: ['Onshore-Windparks', 'Repowering-Begleitung', 'Regelenergie & Spotmarkt'],
  },
  {
    id: 'batteriespeicher',
    icon: '🔋',
    title: 'Batteriespeicher',
    text: 'Speicher heben Erlöse aus Flexibilität: Wir vermarkten Batterien an Spot-, Intraday- und Regelenergiemärkten.',
    facts: ['Standalone & Hybrid', 'Regelleistung', 'Intraday-Arbitrage'],
    intro: 'Batteriespeicher sind der Schlüssel zu Flexibilität. Wir vermarkten Speicher über mehrere Märkte hinweg und maximieren den Multi-Use-Erlös.',
    body: [
      'Ein Speicher kann gleichzeitig Regelleistung bereitstellen, Intraday-Arbitrage betreiben und Erzeugung zwischenspeichern. Unsere KI teilt die Kapazität intelligent auf und optimiert Lade- und Entladezyklen.',
      'Ob Standalone-Speicher oder Hybrid mit PV oder Wind: Wir präqualifizieren, vermarkten und betreiben — bei schonender Fahrweise für die Zelle.',
    ],
    bullets: ['Standalone & Hybrid', 'Multi-Use-Optimierung', 'Regelleistung & Arbitrage'],
  },
  {
    id: 'biogas',
    icon: '🌱',
    title: 'Biogas & flexible Erzeuger',
    text: 'Flexible Fahrweise statt Grundlast: Wir vermarkten Biogas- und KWK-Anlagen dann, wenn der Strom am meisten wert ist.',
    facts: ['Flexibilisierung', 'Bedarfsgerechte Fahrweise', 'Direktvermarktung'],
    intro: 'Biogas- und KWK-Anlagen sind steuerbar — ihr Wert entsteht durch bedarfsgerechte Fahrweise statt starrer Grundlast.',
    body: [
      'Wir vermarkten flexible Erzeuger gezielt in Hochpreisphasen und nutzen ihre Steuerbarkeit für Regelenergie. So wird aus einer Grundlastanlage ein flexibler Marktteilnehmer mit deutlich höheren Erlösen.',
      'Die Flexibilisierung begleiten wir von der Konzeption bis zur laufenden Vermarktung im virtuellen Kraftwerk.',
    ],
    bullets: ['Flexibilisierung', 'Bedarfsgerechte Fahrweise', 'Regelenergie'],
  },
]

export const anlageById = id => anlagen.find(a => a.id === id)

export const values = [
  { icon: '🧭', title: 'Unabhängig', text: 'Wir handeln allein im Interesse unserer Kunden — herstellerunabhängig und ohne Bindung an einen Energieversorger.' },
  { icon: '🔍', title: 'Transparent', text: 'Jede Kilowattstunde, jeder Erlös und jede Abrechnung ist für Sie nachvollziehbar. Keine Black Box.' },
  { icon: '📊', title: 'Datengetrieben', text: 'Entscheidungen basieren auf Echtzeitdaten, Prognosen und Analytik — nicht auf Bauchgefühl.' },
  { icon: '🤝', title: 'Partnerschaftlich', text: 'Faire, kündbare Verträge und ein fester Ansprechpartner. Wir überzeugen durch Leistung, nicht durch Bindung.' },
]

export const milestones = [
  { year: '2021', title: 'Gründung in Zug', text: 'Die Wattrix Operations AG nimmt als unabhängiger Asset-Manager für erneuerbare Energien den Betrieb auf.' },
  { year: '2022', title: 'Aufbau der Direktvermarktung', text: 'Anbindung an EPEX Spot und Intraday, eigenes Bilanzkreis- und Fahrplanmanagement.' },
  { year: '2023', title: 'Start des virtuellen Kraftwerks', text: 'Aggregation der ersten dezentralen Anlagen und Speicher zu einem handelbaren Pool.' },
  { year: '2024', title: 'PPA & Batterievermarktung', text: 'Strukturierung langfristiger Stromabnahmeverträge und Erschließung von Flexibilitätserlösen.' },
  { year: 'Heute', title: '180 MWp unter Betrieb', text: 'Über 180 MWp Erzeugung in Deutschland und der Schweiz vertrauen auf Wattrix.' },
]

export const insights = [
  {
    slug: 'negative-strompreise-sommer',
    tag: 'Marktkommentar',
    date: '12. Juni 2026',
    title: 'Negative Strompreise im Sommer: Was Betreiber jetzt wissen müssen',
    excerpt: 'Steigende Solareinspeisung drückt die Mittagspreise zunehmend ins Negative. Wir zeigen, wie Direktvermarktung und Speicher gegensteuern.',
    body: [
      'An sonnigen Sommertagen übersteigt die Solareinspeisung mittags zunehmend die Nachfrage. Die Folge: Strompreise rutschen an immer mehr Stunden ins Negative — Erzeuger müssen dann faktisch dafür zahlen, einzuspeisen.',
      'In der Direktvermarktung lässt sich gegensteuern: Anlagen können in negativen Stunden gezielt heruntergefahren, Speicher geladen und die Energie in teureren Abendstunden vermarktet werden.',
      'Wer seine Erzeugung in einem virtuellen Kraftwerk bündelt, kann Flexibilität über Märkte hinweg ausspielen und negative Preisphasen in Chancen verwandeln.',
    ],
  },
  {
    slug: 'redispatch-2-0-erklaert',
    tag: 'Wissen',
    date: '28. Mai 2026',
    title: 'Redispatch 2.0 einfach erklärt',
    excerpt: 'Welche Pflichten haben Anlagenbetreiber, und was übernimmt der Direktvermarkter? Ein Überblick über Prozesse und Verantwortlichkeiten.',
    body: [
      'Redispatch 2.0 erlaubt Netzbetreibern, Anlagen ab 100 kW zur Vermeidung von Netzengpässen zu steuern. Für Betreiber entstehen Pflichten bei Stammdaten, Ist- und Planwerten sowie der Abrechnung.',
      'Der Direktvermarkter übernimmt in der Praxis den Großteil: Datenlieferung, Wahl des Bilanzierungsmodells und Abrechnung der Ausfallarbeit. Für Betreiber bleibt der Aufwand minimal.',
    ],
  },
  {
    slug: 'vpp-flexibilitaet',
    tag: 'VPP',
    date: '5. Mai 2026',
    title: 'Wie ein virtuelles Kraftwerk Erlöse aus Flexibilität hebt',
    excerpt: 'Von der Aggregation bis zur Regelleistung: So entsteht aus vielen kleinen Anlagen eine handelbare Einheit mit echter Marktmacht.',
    body: [
      'Eine einzelne Anlage ist an den Strommärkten zu klein, um Flexibilität zu vermarkten. Im virtuellen Kraftwerk werden hunderte Erzeuger und Speicher zu einer steuerbaren Einheit gebündelt.',
      'Diese gebündelte Leistung kann an Spot-, Intraday- und Regelenergiemärkten eingesetzt werden — und erschließt Erlösquellen, die der Einzelanlage verschlossen bleiben.',
    ],
  },
  {
    slug: 'post-eeg-ppa',
    tag: 'PPA',
    date: '18. April 2026',
    title: 'Post-EEG: Mit PPAs planbare Erlöse sichern',
    excerpt: 'Tausende Anlagen fallen aus der Förderung. Power Purchase Agreements schaffen langfristige Sicherheit — wenn sie richtig strukturiert sind.',
    body: [
      'Mit dem Auslaufen der 20-jährigen EEG-Förderung stehen tausende Anlagen vor der Frage, wie sich der Strom künftig wirtschaftlich vermarkten lässt.',
      'Ein gut strukturiertes PPA sichert planbare Erlöse über viele Jahre — vorausgesetzt, Laufzeit, Preismodell und Abnehmerbonität passen zum Risikoprofil der Anlage.',
    ],
  },
  {
    slug: 'ki-prognosen-handel',
    tag: 'Energie AI',
    date: '2. April 2026',
    title: 'Wie KI-Prognosen den Handelserfolg steigern',
    excerpt: 'Präzisere Erzeugungs- und Preisprognosen senken Ausgleichsenergiekosten und heben den Deckungsbeitrag. Ein Blick in unsere Plattform.',
    body: [
      'Die Qualität der Vermarktung steht und fällt mit der Prognose. Je genauer Erzeugung und Preise vorhergesagt werden, desto geringer sind Prognosefehler und damit teure Ausgleichsenergie.',
      'Unsere KI-Modelle lernen kontinuierlich aus Wetter-, Markt- und Anlagendaten. Das Ergebnis: stabilere Fahrpläne, präzisere Gebote und ein messbar höherer Deckungsbeitrag.',
    ],
  },
  {
    slug: 'batteriespeicher-multi-use',
    tag: 'Speicher',
    date: '20. März 2026',
    title: 'Multi-Use: Wie Batteriespeicher mehrfach Erlöse erzielen',
    excerpt: 'Ein Speicher kann gleichzeitig Regelleistung, Arbitrage und Eigenverbrauch bedienen. Die intelligente Aufteilung entscheidet über die Rendite.',
    body: [
      'Batteriespeicher sind flexibel — und genau darin liegt ihr Wert. Über Multi-Use-Strategien lassen sich Regelleistung, Intraday-Arbitrage und Eigenverbrauchsoptimierung kombinieren.',
      'Die Kunst liegt in der dynamischen Aufteilung der Kapazität. Unsere Algorithmen optimieren Lade- und Entladezyklen über alle Märkte hinweg — bei schonender Fahrweise für die Zelle.',
    ],
  },
]

export const insightBySlug = slug => insights.find(a => a.slug === slug)

export const jobs = [
  { title: 'Energy Trader (m/w/d)', location: 'Zug, CH', type: 'Vollzeit', area: 'Handel' },
  { title: 'Spezialist:in Direktvermarktung (m/w/d)', location: 'Remote / DE', type: 'Vollzeit', area: 'Vermarktung' },
  { title: 'Techn. Betriebsführer:in PV & Wind (m/w/d)', location: 'Remote / DE', type: 'Vollzeit', area: 'Betrieb' },
  { title: 'Werkstudent:in Datenanalyse (m/w/d)', location: 'Zug, CH', type: 'Teilzeit', area: 'Analytics' },
]
