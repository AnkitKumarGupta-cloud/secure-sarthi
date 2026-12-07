import { Quote, Star } from 'lucide-react'
import { BRAND } from '../../data/content'
import { TESTIMONIALS } from '../../data/siteContent'
import { SectionHeading } from '../ui/Page'
import { StaggerLi, StaggerUl } from '../ui/Reveal'

export function ClientVoices() {
  const has = TESTIMONIALS.length > 0
  return (
    <section id="clients" aria-labelledby="clients-title" className="bg-mist py-14 lg:py-16">
      <div className="gutter">
        <div className="wrap">
          <SectionHeading
            eyebrow="Client words"
            title={has ? 'What my clients say' : 'Already a client? Tell me how it went'}
            intro={has ? undefined : 'If I have helped you choose, service or claim a policy, a short Google review would mean a great deal. It also helps other families in Bengaluru find honest LIC advice.'}
          />
          {has ? (
            <StaggerUl className="mt-8 grid gap-4 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <StaggerLi key={t.name} className="rounded-[22px] border border-line bg-white p-6">
                  <Quote className="h-6 w-6 text-gold-deep" aria-hidden />
                  <blockquote className="mt-3 text-[1rem] leading-relaxed text-ink">“{t.quote}”</blockquote>
                  <p className="mt-4 font-display text-[0.95rem] font-semibold text-ink">
                    {t.name}
                    {t.place && <span className="font-normal text-ink-soft">, {t.place}</span>}
                  </p>
                </StaggerLi>
              ))}
            </StaggerUl>
          ) : (
            <a
              href={BRAND.googleReview}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-[52px] items-center gap-2.5 rounded-full bg-ink px-6 font-display font-semibold text-white transition hover:bg-brand-deep"
            >
              <Star className="h-5 w-5 fill-gold text-gold" aria-hidden />
              Write a Google review
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
