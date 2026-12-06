import { BRAND, LEGAL_DOCS, PLANS, type PlanId } from './content'
import { PLAN_DETAILS } from './planPages'
import { CLAIM_FAQS } from './siteContent'
import { BLOG_POSTS, findPost } from './blog'
import { NAMED_PLANS, findNamedPlan } from './namedPlans'
import type { Route } from '../lib/router'

/** Everything search engines and link previews need to know about each page. */

export const SITE = {
  url: 'https://secure-sarthi.com',
  name: 'Secure Sarthi',
  locality: 'Bengaluru',
  region: 'Karnataka',
  image: '/og-image.png',
}

export interface PageMeta {
  path: string
  title: string
  description: string
  crumbs: Array<{ name: string; path: string }>
  faqs?: Array<{ q: string; a: string }>
  noindex?: boolean
  article?: { headline: string; published: string; modified: string }
}

const HOME_CRUMB = { name: 'Home', path: '/' }

export function pathFor(route: Route): string {
  switch (route.name) {
    case 'home':
      return '/'
    case 'plans':
      return '/plans'
    case 'plan':
      return `/plans/${route.id}`
    case 'named':
      return `/plans/${route.slug}`
    case 'claims':
      return '/claims'
    case 'about':
      return '/about'
    case 'contact':
      return '/contact'
    case 'blog':
      return '/blog'
    case 'post':
      return `/blog/${route.slug}`
    case 'legal':
      return `/legal/${route.doc}`
    default:
      return '/404'
  }
}

export function metaFor(route: Route): PageMeta {
  switch (route.name) {
    case 'home':
      return {
        path: '/',
        title: `LIC Agent in ${SITE.locality} | ${SITE.name}`,
        description:
          `Talk to an authorized LIC agent in ${SITE.locality}. Compare plans, estimate premiums and get help with existing policies or claims by phone or WhatsApp.`,
        crumbs: [],
      }
    case 'plans':
      return {
        path: '/plans',
        title: `LIC Plans Compared: Endowment, Money Back, Pension, Child | ${SITE.name}`,
        description:
          'Compare four LIC plans side by side: endowment, money back, pension and child. Entry age, term, benefits and who each plan suits, in plain words.',
        crumbs: [HOME_CRUMB, { name: 'Plans', path: '/plans' }],
      }
    case 'plan': {
      const plan = PLANS.find((p) => p.id === route.id)!
      const d = PLAN_DETAILS[route.id as PlanId]
      return {
        path: `/plans/${route.id}`,
        title: `${d.product} (${d.planNo}): Benefits, Eligibility & Premium | ${SITE.name}`,
        description: `${d.product} (${d.planNo}) explained in plain words: benefits, eligibility, a premium example and FAQs. Advice from an authorized LIC agent.`,
        crumbs: [HOME_CRUMB, { name: 'Plans', path: '/plans' }, { name: plan.title, path: `/plans/${route.id}` }],
        faqs: d.faqs,
      }
    }
    case 'named': {
      const n = findNamedPlan(route.slug)!
      const cat = PLANS.find((p) => p.id === n.category)!
      const short = n.name.replace('LIC’s ', '')
      return {
        path: `/plans/${n.slug}`,
        title: `LIC ${short} (${n.planNo}): ${n.searchTopic} | ${SITE.name}`,
        description: `LIC ${short} (Plan ${n.planNo}${n.oldPlanNo ? `, earlier ${n.oldPlanNo}` : ''}) in plain words: ${n.kind.toLowerCase()}, entry age, term, benefits and FAQs. Advice from an LIC agent in ${SITE.locality}.`,
        crumbs: [HOME_CRUMB, { name: 'Plans', path: '/plans' }, { name: cat.title, path: `/plans/${cat.id}` }, { name: short, path: `/plans/${n.slug}` }],
        faqs: n.faqs,
      }
    }
    case 'claims':
      return {
        path: '/claims',
        title: `LIC Claims Help in ${SITE.locality} | ${SITE.name}`,
        description:
          'How to make an LIC claim, the documents you need, how to check claim status and what to do if a claim is rejected. Personal help from an authorized agent.',
        crumbs: [HOME_CRUMB, { name: 'Claims', path: '/claims' }],
        faqs: CLAIM_FAQS,
      }
    case 'about':
      return {
        path: '/about',
        title: `About ${SITE.name} | Your Authorized LIC Agent in ${SITE.locality}`,
        description:
          `About Secure Sarthi: an independent advisory run by an authorized LIC agent in ${SITE.locality} who stays with you from choosing a plan to settling a claim.`,
        crumbs: [HOME_CRUMB, { name: 'About', path: '/about' }],
      }
    case 'contact':
      return {
        path: '/contact',
        title: `Contact an LIC Agent in ${SITE.locality} | ${SITE.name}`,
        description:
          `Call, WhatsApp or email Secure Sarthi, an LIC agent in ${SITE.locality}, for plan advice, premium help, revival, nominations, loans and claims support.`,
        crumbs: [HOME_CRUMB, { name: 'Contact', path: '/contact' }],
      }
    case 'blog':
      return {
        path: '/blog',
        title: `LIC Insurance Guides & Tips from an LIC Agent in ${SITE.locality} | ${SITE.name}`,
        description: `Plain-word LIC guides: how to revive a lapsed policy, change a nominee, take a loan against a policy, pay premiums online and choose between plans. From an LIC agent in ${SITE.locality}.`,
        crumbs: [HOME_CRUMB, { name: 'Blog', path: '/blog' }],
      }
    case 'post': {
      const post = findPost(route.slug)!
      return {
        path: `/blog/${post.slug}`,
        title: `${post.seoTitle} | ${SITE.name}`,
        description: post.description,
        crumbs: [HOME_CRUMB, { name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }],
        faqs: post.faqs,
        article: { headline: post.title, published: post.published, modified: post.modified },
      }
    }
    case 'legal': {
      const doc = LEGAL_DOCS[route.doc]
      return {
        path: `/legal/${route.doc}`,
        title: `${doc.title} | ${SITE.name}`,
        description: `${doc.title} for the ${SITE.name} website.`,
        crumbs: [HOME_CRUMB, { name: doc.title, path: `/legal/${route.doc}` }],
      }
    }
    default:
      return {
        path: '/404',
        title: `Page not found | ${SITE.name}`,
        description: 'This page could not be found.',
        crumbs: [],
        noindex: true,
      }
  }
}

/** Every page that should exist as its own crawlable URL. */
export function allRoutes(): Route[] {
  return [
    { name: 'home' },
    { name: 'plans' },
    ...PLANS.map((p) => ({ name: 'plan', id: p.id }) as Route),
    ...NAMED_PLANS.map((n) => ({ name: 'named', slug: n.slug }) as Route),
    { name: 'claims' },
    { name: 'about' },
    { name: 'contact' },
    { name: 'blog' },
    ...BLOG_POSTS.map((b) => ({ name: 'post', slug: b.slug }) as Route),
    ...(Object.keys(LEGAL_DOCS) as Array<keyof typeof LEGAL_DOCS>).map((doc) => ({ name: 'legal', doc }) as Route),
  ]
}

export const absolute = (path: string) => `${SITE.url}${path === '/' ? '/' : path}`

export function jsonLd(meta: PageMeta): object[] {
  const out: object[] = []
  if (meta.path === '/') {
    const agencyId = `${SITE.url}/#agency`
    out.push({
      '@context': 'https://schema.org',
      '@type': 'InsuranceAgency',
      '@id': agencyId,
      name: SITE.name,
      alternateName: BRAND.hindi,
      url: SITE.url,
      image: absolute(SITE.image),
      description: meta.description,
      sameAs: [BRAND.googleMaps],
      telephone: BRAND.phone,
      email: BRAND.email,
      address: { '@type': 'PostalAddress', addressLocality: SITE.locality, addressRegion: SITE.region, addressCountry: 'IN' },
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'City', name: SITE.locality },
      ],
      knowsAbout: PLANS.map((p) => p.title),
    })
    out.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE.url}/#site`,
      url: SITE.url,
      name: SITE.name,
      publisher: { '@id': agencyId },
      inLanguage: 'en-IN',
    })
  }
  if (meta.crumbs.length > 1) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: meta.crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absolute(c.path) })),
    })
  }
  if (meta.article) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: meta.article.headline,
      description: meta.description,
      datePublished: meta.article.published,
      dateModified: meta.article.modified,
      inLanguage: 'en-IN',
      mainEntityOfPage: absolute(meta.path),
      image: absolute(SITE.image),
      author: { '@type': 'Organization', '@id': `${SITE.url}/#agency`, name: SITE.name, url: SITE.url },
      publisher: { '@type': 'Organization', '@id': `${SITE.url}/#agency`, name: SITE.name, url: SITE.url },
    })
  }
  if (meta.faqs?.length) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: meta.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  return out
}

/** Updates the head for client-side navigation. Prerendered HTML already carries the same tags. */
export function applyMeta(meta: PageMeta) {
  document.title = meta.title
  const set = (selector: string, attr: string, value: string) => {
    const el = document.head.querySelector(selector)
    if (el) el.setAttribute(attr, value)
  }
  set('meta[name="description"]', 'content', meta.description)
  set('link[rel="canonical"]', 'href', absolute(meta.path))
  set('meta[property="og:title"]', 'content', meta.title)
  set('meta[property="og:description"]', 'content', meta.description)
  set('meta[property="og:url"]', 'content', absolute(meta.path))
  set('meta[name="twitter:title"]', 'content', meta.title)
  set('meta[name="twitter:description"]', 'content', meta.description)
  set('meta[name="robots"]', 'content', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
  const ld = document.getElementById('ld-json')
  if (ld) ld.textContent = JSON.stringify(jsonLd(meta))
}
