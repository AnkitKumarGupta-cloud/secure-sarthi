import { ArrowRight, Clock } from 'lucide-react'
import { BRAND } from '../data/content'
import { BLOG_POSTS, formatDate } from '../data/blog'
import { ButtonLink } from '../components/ui/Button'
import { FadeUp } from '../components/ui/Reveal'
import { Band, PageHero } from '../components/ui/Page'
import { Link } from '../lib/router'

export function BlogPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
        eyebrow="LIC guides"
        title="LIC insurance guides in plain words"
        lead="Short, practical answers on choosing a plan, paying premiums, reviving a policy and settling claims, from an authorized LIC agent in Bengaluru."
      />
      <Band className="!pt-4">
        <ul className="grid gap-5 md:grid-cols-2">
          {BLOG_POSTS.map((p) => (
            <li key={p.slug} className="kv-lift flex flex-col rounded-[22px] border border-line bg-white p-6 shadow-[0_8px_22px_-16px_rgb(var(--ink)/0.4)]">
              <p className="eyebrow text-brand-deep">{p.category}</p>
              <h2 className="mt-2 text-[1.3rem] font-[740] leading-snug text-ink">
                <Link to={`/blog/${p.slug}`} className="rounded underline-offset-4 hover:underline">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-2 flex-1 text-[0.98rem] leading-relaxed text-ink-soft">{p.description}</p>
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.88rem] text-ink-soft">
                <time dateTime={p.published}>{formatDate(p.published)}</time>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-4 w-4" aria-hidden />
                  {p.readMins} min read
                </span>
                <Link to={`/blog/${p.slug}`} className="ml-auto inline-flex items-center gap-1 font-display font-semibold text-brand-deep hover:underline">
                  Read guide
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </p>
            </li>
          ))}
        </ul>
        <FadeUp className="mt-10 flex flex-col gap-4 rounded-[28px] bg-sky p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[1.5rem] font-[740] text-ink">Have a question that is not here?</h2>
            <p className="mt-1 text-ink-soft">Ask me directly. I will answer in plain words, with no pressure to buy.</p>
          </div>
          <ButtonLink to="/contact" size="lg" arrow>
            Talk to me
          </ButtonLink>
        </FadeUp>
        <p className="mt-6 max-w-[46rem] text-[0.82rem] leading-snug text-ink-soft">{BRAND.disclaimer}</p>
      </Band>
    </>
  )
}
