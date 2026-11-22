import { ArrowRight } from 'lucide-react'
import { BLOG_POSTS } from '../../data/blog'
import { Link } from '../../lib/router'
import { ButtonLink } from '../ui/Button'

/** Links the home page to the blog so visitors and search engines find the guides. */
export function LatestGuides() {
  const posts = BLOG_POSTS.slice(0, 3)
  return (
    <section id="guides" aria-labelledby="guides-title" className="bg-white py-12 lg:py-16">
      <div className="gutter">
        <div className="wrap">
          <p className="eyebrow text-brand-deep">LIC guides</p>
          <h2 id="guides-title" className="mt-2 max-w-[40rem] text-[1.75rem] font-[740] leading-[1.12] text-ink sm:text-[2.1rem]">
            Plain answers to common LIC questions
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug} className="kv-lift flex flex-col rounded-[22px] border border-line bg-white p-5 shadow-[0_8px_22px_-16px_rgb(var(--ink)/0.4)]">
                <p className="eyebrow text-brand-deep">{p.category}</p>
                <h3 className="mt-2 flex-1 font-display text-[1.1rem] font-semibold leading-snug text-ink">
                  <Link to={`/blog/${p.slug}`} className="hover:underline">
                    {p.title}
                  </Link>
                </h3>
                <Link to={`/blog/${p.slug}`} className="mt-4 inline-flex items-center gap-1 font-display font-semibold text-brand-deep hover:underline">
                  Read guide
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink to="/blog" variant="outline" arrow className="mt-7">
            All guides
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
