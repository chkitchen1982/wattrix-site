import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import { useRoute } from './router.js'

import Home from './pages/Home.jsx'
import Leistungen from './pages/Leistungen.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import ServiceTopic from './pages/ServiceTopic.jsx'
import Anlagentypen from './pages/Anlagentypen.jsx'
import AnlageDetail from './pages/AnlageDetail.jsx'
import KI from './pages/KI.jsx'
import Pakete from './pages/Pakete.jsx'
import Referenzen from './pages/Referenzen.jsx'
import Unternehmen from './pages/Unternehmen.jsx'
import UeberUns from './pages/UeberUns.jsx'
import Team from './pages/Team.jsx'
import Nachhaltigkeit from './pages/Nachhaltigkeit.jsx'
import Karriere from './pages/Karriere.jsx'
import Aktuelles from './pages/Aktuelles.jsx'
import ArticleDetail from './pages/ArticleDetail.jsx'
import Faq from './pages/Faq.jsx'
import Kontakt from './pages/Kontakt.jsx'
import Impressum from './pages/Impressum.jsx'
import Datenschutz from './pages/Datenschutz.jsx'

const routes = {
  '/': Home,
  '/leistungen': Leistungen,
  '/anlagentypen': Anlagentypen,
  '/ki': KI,
  '/pakete': Pakete,
  '/referenzen': Referenzen,
  '/unternehmen': Unternehmen,
  '/ueber-uns': UeberUns,
  '/team': Team,
  '/nachhaltigkeit': Nachhaltigkeit,
  '/karriere': Karriere,
  '/aktuelles': Aktuelles,
  '/faq': Faq,
  '/kontakt': Kontakt,
  '/impressum': Impressum,
  '/datenschutz': Datenschutz,
}

function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <p className="eyebrow">404</p>
        <h1>Seite nicht gefunden</h1>
        <p style={{ color: 'var(--muted)' }}>Die aufgerufene Seite existiert nicht.</p>
        <a className="btn" href="#/">Zurück zur Startseite</a>
      </div>
    </section>
  )
}

function resolve(route) {
  if (routes[route]) return { Page: routes[route] }

  if (route.startsWith('/leistungen/')) {
    const rest = route.slice('/leistungen/'.length).split('/').filter(Boolean)
    if (rest.length === 1) return { Page: ServiceDetail, props: { id: rest[0] } }
    if (rest.length === 2) return { Page: ServiceTopic, props: { serviceId: rest[0], topicId: rest[1] } }
  }

  if (route.startsWith('/anlagentypen/')) {
    return { Page: AnlageDetail, props: { id: route.slice('/anlagentypen/'.length) } }
  }

  if (route.startsWith('/aktuelles/')) {
    return { Page: ArticleDetail, props: { slug: route.slice('/aktuelles/'.length) } }
  }

  return { Page: NotFound }
}

export default function App() {
  const route = useRoute()
  const { Page, props = {} } = resolve(route)
  return (
    <>
      <Nav route={route} />
      <main>
        <Page {...props} />
      </main>
      <Footer />
    </>
  )
}
