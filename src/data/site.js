import { services } from './services.js'
import { topicsFor } from './topics.js'
import { insights, anlagen } from './content.js'

const node = (label, path, children = []) => ({ label, path, children })

// The full information architecture (L1 → L2 → L3).
export const tree = node('Start', '/', [
  node('Leistungen', '/leistungen',
    services.map(s => node(
      s.title,
      `/leistungen/${s.id}`,
      topicsFor(s.id).map(t => node(t.title, `/leistungen/${s.id}/${t.id}`)),
    )),
  ),
  node('Anlagentypen', '/anlagentypen',
    anlagen.map(a => node(a.title, `/anlagentypen/${a.id}`)),
  ),
  node('Pakete & Preise', '/pakete'),
  node('Energie AI', '/ki'),
  node('Referenzen', '/referenzen'),
  node('Unternehmen', '/unternehmen', [
    node('Über uns', '/ueber-uns'),
    node('Team Members', '/team'),
    node('Nachhaltigkeit', '/nachhaltigkeit'),
    node('Karriere', '/karriere'),
  ]),
  node('Aktuelles', '/aktuelles',
    insights.map(a => node(a.title, `/aktuelles/${a.slug}`)),
  ),
  node('FAQ', '/faq'),
  node('Kontakt', '/kontakt'),
  node('Impressum', '/impressum'),
  node('Datenschutz', '/datenschutz'),
])

// Index every node with a pointer to its parent.
const index = new Map()
;(function walk(n, parent) {
  index.set(n.path, { node: n, parent })
  n.children.forEach(c => walk(c, n))
})(tree, null)

// Breadcrumb trail from Start down to the given path (inclusive).
export function trail(path) {
  const out = []
  let entry = index.get(path)
  while (entry && entry.node.path !== '/') {
    out.unshift(entry.node)
    entry = entry.parent ? index.get(entry.parent.path) : null
  }
  out.unshift(tree)
  return out
}

export const childrenOf = path => (index.get(path)?.node.children ?? [])
export const siblingsOf = path => (index.get(path)?.parent?.children ?? [])
export const parentOf = path => (index.get(path)?.parent ?? null)
