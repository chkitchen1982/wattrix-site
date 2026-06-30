# Wattrix Operations AG — Website

Marketing-Website für die (fiktive/Demo) **Wattrix Operations AG**, einen unabhängigen
Asset-Manager und Stromhändler für erneuerbare Energien mit Sitz in Zug.
Single-Page-App (React + Vite), rein statisch, mehrseitig über Hash-Routing.

## Stack & Befehle
- React 18 + Vite 5, kein TypeScript, kein UI-Framework (handgeschriebenes CSS in `src/styles.css`).
- `npm install` · `npm run dev` (localhost:5173) · `npm run build` → `dist/` · `npm run preview`.
- `vite.config.js` hat `base: './'` (relative Pfade) → `dist/index.html` lässt sich per Doppelklick offline öffnen und funktioniert unter jedem Unterpfad (GitHub Pages Projektseite).

## Architektur
- **Eigener Hash-Router** in `src/router.js` (kein react-router). `useRoute()` liest `location.hash`,
  scrollt bei Navigation nach oben, schließt Same-Route-Klicks ab (scroll-to-top).
- **`src/App.jsx`** = Route-Tabelle + `resolve()` für dynamische Routen:
  - `/leistungen/<id>` → `ServiceDetail`, `/leistungen/<id>/<topic>` → `ServiceTopic`
  - `/anlagentypen/<id>` → `AnlageDetail`, `/aktuelles/<slug>` → `ArticleDetail`
- **`src/data/site.js`** = zentrale Informationsarchitektur (Baum). Treibt **Breadcrumbs**
  (`components/Breadcrumbs.jsx` via `trail(path)`) und Eltern/Kind-Listen. `PageHeader` bekommt `path`.
- **Datenquellen** unter `src/data/`: `services.js` (6 Leistungen), `topics.js` (L3-Unterthemen),
  `content.js` (anlagen, insights, jobs, values, milestones), `team.js`.

## Seitenhierarchie (L1 → L2 → L3)
- **Leistungen** (`/leistungen`) → 6 Services als L2 (`/leistungen/<id>`) → einige mit L3-Themen
  (`/leistungen/direktvermarktung/redispatch-2-0` etc.). Anlagentypen erscheinen im Detail von
  **Technische Betriebsführung** (`EnergySources` nur wenn `s.id === 'betriebsfuehrung'`).
- **Energie AI** (`/ki`) — hervorgehobenes Nav-Item ganz links (KI-Plattform, früher „Wattrix Intelligence").
- **Pakete & Preise** (`/pakete`) — 4 Tarife: Basis, Plus (featured/blau), Pro (dunkleres Blau,
  Preis „ab 0,03 €/kWp aus Stromhandel"), **AI Enhanced** (dunkel navy + gold).
- **Referenzen** (`/referenzen`), **Anlagentypen** (`/anlagentypen` + 4 Typen-Detailseiten).
- **Unternehmen** (`/unternehmen`) → Über uns, **Team Members** (`/team`), Nachhaltigkeit, Karriere.
- **Aktuelles** (`/aktuelles` + Artikel-Detailseiten), **FAQ**, **Kontakt**, **Impressum**, **Datenschutz**.

## Inhaltliche Konventionen (WICHTIG — bei Änderungen beibehalten)
- Alle sichtbaren Texte sind **Deutsch**.
- **Keine** Erwähnung von MwSt./„CH-konform, ohne MwSt." (wurde bewusst entfernt).
- Reichweite ist **„EU"** (nicht „Deutschland und der Schweiz").
- Branchenterminologie aktiv nutzen: Direktvermarktung, Bilanzkreismanagement, Redispatch 2.0,
  EPEX Spot/Intraday, Regelenergie, PPA, Herkunftsnachweise, Batterievermarktung, VPP.
- AI-Marke heißt **„Energie AI"** (Nav zeigt „✦ Energie AI").
- Impressum: Handelsregister-Nr. **CH-170.3.052.628-0**, Verwaltungsrätin **Sarita Pejin**.
  CHE-UID / Gründungsdatum / Aktienkapital / Zweck sind NICHT bekannt → nicht erfinden.

## Marke / CSS
- Farben in `:root`: `--navy #16335b`, `--blue #1f4e8c`, `--strom #18a0e8`, `--grau #5c7088`,
  `--gold #e6b450` (AI-Tarif).
- Logos/Assets in `public/` (logo-color/white.svg, favicon.svg, appicon.svg, `img/*.svg`).
  Bild-`src` in JSX sind **relativ** (z. B. `src="logo-color.svg"`), nicht `/...` — wegen `base: './'`.

## Team-Fotos (Platzhalter!)
`public/team/*.jpg` sind **Platzhalter-Porträts** (von randomuser.me heruntergeladen), KEINE echten
Mitarbeiter. Vor Live-Gang durch echte Fotos ersetzen (gleiche Dateinamen überschreiben).
6 Personen (4 m / 2 w, 5 weiß / 1 asiatisch = Vivian Lam). Nur Fabian Schmid (BD) hat eine
E-Mail (f.schmid@wattrix.ch). Hinweis: Es gibt KEIN Tool zum Generieren echter Fotos.

## Deployment
- GitHub-Repo: **https://github.com/chkitchen1982/wattrix-site** (public).
- GitHub Actions Workflow `.github/workflows/deploy.yml` baut & deployt auf GitHub Pages bei push auf `main`.
- **Pages ist derzeit DEAKTIVIERT** (auf Wunsch offline genommen). Wieder online schalten:
  `gh api -X POST repos/chkitchen1982/wattrix-site/pages -f build_type=workflow` und dann Workflow erneut auslösen
  (`gh workflow run "Deploy to GitHub Pages"`). URL wäre wieder `https://chkitchen1982.github.io/wattrix-site/`.
- `gh` liegt unter `~/.local/bin/gh` (kein Homebrew auf diesem Rechner).

## Update-Workflow
```
cd ~/Desktop/wattrix-site
# Änderungen ...
npm run build           # lokal prüfen
git add -A && git commit -m "..." && git push   # Actions deployt automatisch (wenn Pages aktiv)
```
