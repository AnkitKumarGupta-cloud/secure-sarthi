import { Clock } from 'lucide-react'
import { BRAND } from '../data/content'
import { BLOG_POSTS, findPost, formatDate } from '../data/blog'
import { ButtonLink } from '../components/ui/Button'
import { FadeUp } from '../components/ui/Reveal'
import { Band, Faq, PageHero } from '../components/ui/Page'
import { Link } from '../lib/router'
import { NotFound } from './NotFound'

export function BlogPostPage({ slug }: { slug: string }) {
  const post = findPost(slug)
  if (!post) return <NotFound />
  const more = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Blog', to: '/blog' }, { label: post.category }]}
        eyebrow={post.category}
        title={post.title}
        lead={
          <>
            {post.intro}
            <span className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.92rem]">
              <span>By {BRAND.name}</span>
              <time dateTime={post.modified}>Updated {formatDate(post.modified)}</time>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-4 w-4" aria-hidden />
                {post.readMins} min read
              </span>
            </span>
          </>
        }
      />
      <Band className="!pt-4">
        <article className="mx-auto max-w-[44rem]">
          {post.sections.map((s) => (
            <section key={s.heading} className="mt-10 first:mt-0">
              <h2 className="font-display text-[1.5rem] font-[740] leading-snug text-ink">{s.heading}</h2>
              <div className="mt-3 space-y-4 text-[1.05rem] leading-relaxed text-ink-soft">
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.points && (
                  <ul className="list-disc space-y-2 pl-6 marker:text-brand">
                    {s.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <section className="mt-12" aria-labelledby="post-faq">
            <h2 id="post-faq" className="font-display text-[1.5rem] font-[740] text-ink">
              Common questions
            </h2>
            <div className="mt-4">
              <Faq items={post.faqs} />
            </div>
          </section>

          <section className="mt-10" aria-labelledby="post-next">
            <h2 id="post-next" className="font-display text-[1.2rem] font-[700] text-ink">
              Related pages
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {post.related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="inline-flex min-h-[44px] items-center rounded-full bg-sky px-4 font-display font-semibold text-brand-deep transition hover:bg-ink hover:text-white">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-8 text-[0.82rem] leading-snug text-ink-soft">
            This guide is general information in plain words. Rules, rates and time limits can change, so your policy document and LIC’s own notices are the final authority. {BRAND.disclaimer}
          </p>
        </article>

        <FadeUp className="mt-12 flex flex-col gap-4 rounded-[28px] bg-sky p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[1.5rem] font-[740] text-ink">Want this explained for your policy?</h2>
            <p className="mt-1 text-ink-soft">Call or WhatsApp an LIC agent in Bengaluru. I will explain your options first.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/plans" variant="outline" size="lg">
              See our plans
            </ButtonLink>
            <ButtonLink to="/contact" size="lg" arrow>
              Talk to me
            </ButtonLink>
          </div>
        </FadeUp>

        <section className="mt-12" aria-labelledby="more-guides">
          <h2 id="more-guides" className="font-display text-[1.5rem] font-[740] text-ink">
            More LIC guides
          </h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {more.map((p) => (
              <li key={p.slug} className="kv-lift rounded-[22px] border border-line bg-white p-5">
                <p className="eyebrow text-brand-deep">{p.category}</p>
                <Link to={`/blog/${p.slug}`} className="mt-2 block font-display text-[1.05rem] font-semibold leading-snug text-ink hover:underline">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Band>
    </>
  )
}
