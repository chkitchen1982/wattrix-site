// Level-3 sub-topics, grouped by their parent service (Level-2).
export const topics = {
  direktvermarktung: [
    {
      id: 'redispatch-2-0',
      title: 'Redispatch 2.0',
      intro: 'Netzdienlicher Anlagenbetrieb ohne Aufwand für Sie — wir übernehmen die komplette Abwicklung.',
      body: [
        'Mit Redispatch 2.0 können Netzbetreiber die Einspeisung von Anlagen ab 100 kW steuern, um Netzengpässe zu vermeiden. Für Betreiber bedeutet das neue Pflichten bei Datenbereitstellung, Abrechnung und Bilanzierung.',
        'Wir übernehmen die gesamte Redispatch-2.0-Abwicklung: Stammdatenpflege, Ist- und Planwertlieferung, die Wahl des Bilanzierungsmodells (Prognose- oder Planwertmodell) sowie die Abrechnung von Ausfallarbeit und Mehr-/Mindererlösen.',
      ],
      bullets: ['Stamm- & Bewegungsdatenmanagement', 'Prognose- oder Planwertmodell', 'Abrechnung der Ausfallarbeit'],
    },
    {
      id: 'bilanzkreismanagement',
      title: 'Bilanzkreismanagement',
      intro: 'Ein präzise geführter Bilanzkreis senkt teure Ausgleichsenergie und stabilisiert Ihre Erlöse.',
      body: [
        'Jede vermarktete Anlage gehört zu einem Bilanzkreis, in dem Einspeisung und Entnahme viertelstundengenau ausgeglichen werden müssen. Abweichungen zwischen Prognose und Ist verursachen Ausgleichsenergiekosten.',
        'Wir führen Ihren Bilanzkreis, erstellen präzise Fahrpläne und gleichen Abweichungen über Intraday-Handel aus — gestützt auf KI-Prognosen, die den Prognosefehler kontinuierlich senken.',
      ],
      bullets: ['Viertelstundengenaue Fahrpläne', 'Intraday-Ausgleich von Abweichungen', 'KI-gestützte Prognosen'],
    },
    {
      id: 'marktpraemie',
      title: 'Marktprämie & Erlösmodell',
      intro: 'Wie aus Börsenpreis und Marktprämie Ihr Gesamterlös entsteht.',
      body: [
        'In der geförderten Direktvermarktung erhalten Sie den Börsenerlös plus die gleitende Marktprämie, die die Differenz zum anzulegenden Wert ausgleicht. So bleiben Ihre Erlöse planbar, während Sie an Marktchancen partizipieren.',
        'Wir maximieren den Börsenerlös durch optimierte Vermarktung und sorgen für die korrekte, prüffähige Abrechnung der Marktprämie.',
      ],
      bullets: ['Gleitende Marktprämie', 'Optimierter Börsenerlös', 'Prüffähige Abrechnung'],
    },
  ],
  'stromhandel-vpp': [
    {
      id: 'spot-intraday',
      title: 'Spot- & Intraday-Handel',
      intro: 'Vollautomatisierter Handel an den europäischen Kurzfristmärkten — rund um die Uhr.',
      body: [
        'Am Day-Ahead- und Intraday-Markt entscheidet sich, zu welchem Preis Ihr Strom verkauft wird. Preise schwanken stündlich, teils im Minutentakt.',
        'Unsere Handelsalgorithmen agieren 24/7, reagieren in Sekunden auf Preissignale und verschieben die Vermarktung dorthin, wo der Strom am meisten wert ist.',
      ],
      bullets: ['Day-Ahead- & Intraday-Auktionen', 'Algorithmischer 24/7-Handel', 'Sekundenschnelle Reaktion'],
    },
    {
      id: 'regelenergie',
      title: 'Regelenergie',
      intro: 'Zusätzliche Erlöse, indem Ihre Anlage das Netz stabilisiert.',
      body: [
        'Der Übertragungsnetzbetreiber benötigt Regelleistung, um Frequenzschwankungen auszugleichen. Speicher und flexible Anlagen können diese Leistung bereitstellen und werden dafür vergütet.',
        'Im Verbund unseres virtuellen Kraftwerks präqualifizieren und vermarkten wir Ihre Flexibilität an den Regelenergiemärkten (FCR, aFRR, mFRR).',
      ],
      bullets: ['Präqualifikation', 'FCR, aFRR & mFRR', 'Vergütung für Flexibilität'],
    },
    {
      id: 'batterievermarktung',
      title: 'Batterievermarktung',
      intro: 'Speicher heben den größten Wert, wenn sie über mehrere Märkte hinweg optimiert werden.',
      body: [
        'Ein Batteriespeicher kann gleichzeitig an Spot-, Intraday- und Regelenergiemärkten Erlöse erzielen. Die Kunst liegt in der intelligenten Aufteilung der Kapazität (Multi-Use).',
        'Unsere KI optimiert Lade- und Entladezyklen über alle Märkte hinweg und maximiert so den Deckungsbeitrag — bei schonender Fahrweise für die Zelle.',
      ],
      bullets: ['Multi-Use-Optimierung', 'Intraday-Arbitrage', 'Schonende Zyklenführung'],
    },
  ],
  ppa: [
    {
      id: 'ppa-erzeuger',
      title: 'PPA für Erzeuger',
      intro: 'Langfristige Abnahmeverträge sichern planbare Erlöse — besonders nach der Förderung.',
      body: [
        'Ein Power Purchase Agreement ist ein direkter, langfristiger Stromliefervertrag zwischen Erzeuger und Abnehmer. Er schafft Planungssicherheit über 5, 10 oder mehr Jahre.',
        'Wir strukturieren das passende PPA, finden bonitätsstarke Abnehmer und übernehmen Vermarktung, Fahrplan und Bilanzierung über die gesamte Laufzeit.',
      ],
      bullets: ['Laufzeiten von 5–15 Jahren', 'Bonitätsstarke Abnehmer', 'Vermarktung über die Laufzeit'],
    },
    {
      id: 'herkunftsnachweise',
      title: 'Herkunftsnachweise & Zertifikate',
      intro: 'Die grüne Eigenschaft Ihres Stroms ist ein eigener Wert — wir vermarkten sie.',
      body: [
        'Herkunftsnachweise (HKN) belegen die erneuerbare Herkunft des Stroms und können getrennt vermarktet werden. Sie sind für Abnehmer mit Grünstromzielen ein gefragtes Gut.',
        'Wir registrieren, verwalten und vermarkten Ihre Herkunftsnachweise und Grünstromzertifikate — und steigern so Ihren Gesamterlös.',
      ],
      bullets: ['HKN-Registrierung & -Verwaltung', 'Vermarktung der grünen Eigenschaft', 'Höherer Gesamterlös'],
    },
  ],
}

export const topicsFor = id => topics[id] || []
export const findTopic = (sid, tid) => (topics[sid] || []).find(t => t.id === tid)
