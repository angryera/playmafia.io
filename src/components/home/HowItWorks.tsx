import { useEffect, useRef, useState } from 'react'
import { HOW_IT_WORKS } from '../../consts/Game'
import { SectionHeading } from './Reveal'

/**
 * Sticky scroll story: the image panel stays pinned on desktop while the
 * numbered steps scroll past; the active step drives the image + progress.
 */
export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    stepRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const total = HOW_IT_WORKS.length

  return (
    <section id="how-it-works" className="relative bg-ink py-24 lg:py-36 scroll-mt-20">
      <div className="mx-auto px-5 sm:px-8 max-w-[1440px]">
        <SectionHeading
          eyebrow="How the game works"
          title={<>Seven steps from the street<br className="hidden sm:block" /> to the <span className="text-gold-gradient italic">top table</span>.</>}
          lead="Every mobster walks the same road. How far you get, and whether you survive, is up to you."
        />

        <div className="lg:gap-20 lg:grid lg:grid-cols-2 mt-16 lg:mt-24">
          {/* Sticky visual (desktop) */}
          <div className="hidden lg:block">
            <div className="top-28 sticky">
              <div className="relative border border-white/10 rounded-3xl aspect-[4/5] overflow-hidden">
                {HOW_IT_WORKS.map((s, i) => (
                  <img
                    key={s.title}
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${i === active ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <div className="right-8 bottom-8 left-8 absolute">
                  <div className="font-display font-black text-gold/90 text-[7rem] leading-none">
                    {String(active + 1).padStart(2, '0')}
                  </div>
                  <div className="flex gap-1.5 mt-4">
                    {HOW_IT_WORKS.map((_, i) => (
                      <span
                        key={i}
                        className={`h-1 rounded-full transition-all duration-500 ${i <= active ? 'bg-gold' : 'bg-white/20'} ${i === active ? 'w-10' : 'w-4'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Steps */}
          <ol className="relative">
            <span className="hidden lg:block top-0 bottom-0 left-[1.15rem] absolute bg-white/10 w-px" />
            {HOW_IT_WORKS.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => { stepRefs.current[i] = el }}
                data-index={i}
                className={`relative lg:pl-16 py-10 lg:py-0 lg:min-h-[70vh] flex flex-col justify-center transition-opacity duration-500 ${i === active ? 'lg:opacity-100' : 'lg:opacity-35'}`}
              >
                <span
                  className={`hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 w-[2.3rem] h-[2.3rem] items-center justify-center rounded-full border font-body text-xs font-semibold transition-colors ${i <= active ? 'bg-gold text-ink border-gold' : 'bg-ink text-smoke border-white/20'}`}
                >
                  {i + 1}
                </span>

                {/* Mobile image */}
                <img src={s.image} alt="" loading="lazy" className="lg:hidden mb-6 border border-white/10 rounded-2xl w-full aspect-[16/10] object-cover" />

                <p className="eyebrow text-gold">
                  {s.kicker}{' '}
                  <span className="text-smoke/60">· {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
                </p>
                <h3 className="mt-3 font-display font-bold text-bone text-3xl sm:text-4xl leading-tight">{s.title}</h3>
                <p className="mt-4 max-w-lg font-body text-smoke text-base sm:text-lg leading-relaxed">{s.body}</p>
                <ul className="space-y-2 mt-6">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 font-body text-bone/80 text-sm">
                      <span className="bg-gold rounded-full w-1.5 h-1.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
