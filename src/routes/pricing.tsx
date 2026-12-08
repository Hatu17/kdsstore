import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { formatPKR, packages, serviceRates } from '../lib/pricing'
import { pageMeta, socials } from '../lib/site'

export const Route = createFileRoute('/pricing')({
  component: Pricing,
  head: () =>
    pageMeta(
      'Pricing',
      'Starting prices for logo design, YouTube thumbnails, wedding invitations, social posts and AI video from Khan Design & Services in Pakistan.',
    ),
})

const whatsapp = socials.find((s) => s.id === 'whatsapp')

function quoteLink(subject: string) {
  if (!whatsapp?.href) return undefined
  const text = `Hi KDS, I'd like a quote for: ${subject}`
  return `${whatsapp.href}?text=${encodeURIComponent(text)}`
}

function Pricing() {
  return (
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <section className="pt-14 pb-20 md:pt-20">
        <p className="eyebrow rise mb-6">Pricing</p>
        <h1 className="display rise max-w-4xl text-[clamp(3rem,7.5vw,7rem)] [animation-delay:80ms]">
          Clear{' '}
          <em className="foil font-serif font-normal italic tracking-[-0.02em]">
            starting
          </em>{' '}
          rates.
        </h1>
        <p className="rise mt-8 max-w-2xl text-lg leading-relaxed text-paper/75 [animation-delay:200ms]">
          Every brief is different, so these are starting points rather than
          fixed prices. Tell me what you need and you&rsquo;ll get an exact
          quote before any work begins. No hidden fees.
        </p>
      </section>

      <section aria-labelledby="packages" className="pb-28">
        <h2 id="packages" className="sr-only">
          Packages
        </h2>
        <ul className="grid gap-6 lg:grid-cols-3">
          {packages.map((p) => {
            const href = quoteLink(`${p.name} package`)
            return (
              <li
                key={p.id}
                className={`relative flex flex-col rounded-[2rem] border p-8 md:p-10 ${
                  p.featured
                    ? 'border-gold/60 bg-ink-2 shadow-[0_30px_80px_-40px_rgb(217_178_95/0.5)]'
                    : 'border-line-soft bg-ink'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-gold px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ink">
                    Most popular
                  </span>
                )}
                <h3 className="display text-3xl">{p.name}</h3>
                <p className="mt-2 text-paper/65">{p.tagline}</p>
                <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  Starting from
                </p>
                <p className="display mt-2 text-[clamp(2.4rem,4vw,3.25rem)] text-gold-hi">
                  {formatPKR(p.pkr)}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  ≈ US${p.usd} for international clients
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {p.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-paper/85">
                      <Check
                        aria-hidden="true"
                        size={18}
                        className="mt-0.5 shrink-0 text-gold"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={p.featured ? 'btn-gold' : 'btn-ghost'}
                    >
                      Request a quote
                      <ArrowRight aria-hidden="true" size={16} />
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className={p.featured ? 'btn-gold' : 'btn-ghost'}
                    >
                      Request a quote
                      <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="hairline" />

      <section aria-labelledby="rates" className="py-28">
        <p className="eyebrow mb-4">Per service</p>
        <h2
          id="rates"
          className="display mb-16 text-[clamp(2.4rem,5vw,4.5rem)]"
        >
          Single-item{' '}
          <em className="font-serif font-normal italic text-gold">rates</em>.
        </h2>
        <div className="grid gap-12 sm:grid-cols-2">
          {serviceRates.map((group, i) => (
            <div key={group.category}>
              <h3 className="mb-6 border-b border-gold/40 pb-3 font-mono text-xs uppercase tracking-[0.2em] text-gold">
                0{i + 1} · {group.category}
              </h3>
              <dl className="space-y-4">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 border-b border-line-soft pb-4"
                  >
                    <dt className="display text-xl tracking-tight text-paper/90 md:text-2xl">
                      {item.name}
                    </dt>
                    <dd className="shrink-0 text-right">
                      <span className="block font-mono text-sm text-gold-hi">
                        from {formatPKR(item.pkr)}
                      </span>
                      <span className="block font-mono text-[0.7rem] text-muted">
                        ≈ US${item.usd}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="custom"
        className="rounded-[2rem] border border-line bg-ink-2 p-10 md:p-16"
      >
        <p className="eyebrow mb-4">Something else?</p>
        <h2
          id="custom"
          className="display max-w-3xl text-[clamp(2rem,4.5vw,3.75rem)]"
        >
          Bigger project or a mix of services? Get a{' '}
          <em className="font-serif font-normal italic text-gold">custom</em>{' '}
          quote.
        </h2>
        <p className="mt-6 max-w-2xl text-paper/70">
          Prices are in Pakistani rupees, with approximate US dollar amounts for
          clients abroad. Payment details are agreed before work starts.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/contact" className="btn-gold">
            Get a free consultation <ArrowRight aria-hidden="true" size={16} />
          </Link>
          {whatsapp?.href && (
            <a
              href={quoteLink('a custom project')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <MessageCircle aria-hidden="true" size={16} /> WhatsApp me
            </a>
          )}
        </div>
      </section>
    </div>
  )
}
