import { type ComponentType, type ReactNode, useEffect, useRef, useState } from 'react'
import {
  LuBanknote,
  LuCheck,
  LuChevronLeft,
  LuChevronRight,
  LuCrosshair,
  LuLandmark,
  LuMapPin,
  LuPause,
  LuPlay,
  LuTrendingUp,
  LuUserPlus,
  LuUsers,
} from 'react-icons/lu'
import { HOW_IT_WORKS } from '../../consts/Game'
import { SectionHeading } from './Reveal'

const ICONS: ComponentType<{ className?: string }>[] = [
  LuUserPlus,
  LuBanknote,
  LuTrendingUp,
  LuMapPin,
  LuUsers,
  LuCrosshair,
  LuLandmark,
]

/** How long each step stays on screen while auto-playing. */
const STEP_MS = 7000
const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Interactive journey: a 7-stop rail across the top and one feature card for
 * the selected step. Plays through the steps on its own while on screen, and
 * hands control to the visitor as soon as they pick a step.
 */
export default function HowItWorks() {
  const total = HOW_IT_WORKS.length
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovering, setHovering] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLOListElement>(null)

  const running = playing && !hovering && onScreen
  const step = HOW_IT_WORKS[active]
  const Icon = ICONS[active]

  // Only auto-play while the walkthrough is actually visible
  useEffect(() => {
    const el = boxRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Respect reduced motion: start paused
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  // Auto-advance; the fill under the active rail stop runs on the same clock
  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setActive((a) => (a + 1) % total), STEP_MS)
    return () => window.clearTimeout(t)
  }, [running, active, total])

  // Keep the active stop centred when the rail scrolls sideways (mobile)
  useEffect(() => {
    const rail = railRef.current
    const el = rail?.children[active] as HTMLElement | undefined
    if (rail && el && rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({ left: el.offsetLeft - rail.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' })
    }
  }, [active])

  const pick = (i: number) => {
    setPlaying(false)
    setActive((i + total) % total)
  }

  return (
    <section id="how-it-works" className="relative bg-ink py-16 lg:py-24 overflow-hidden scroll-mt-20">
      <div className="top-1/3 -left-40 absolute bg-gold/[0.06] blur-[140px] rounded-full w-[700px] h-[700px] pointer-events-none" />

      <div className="relative mx-auto px-5 sm:px-8 max-w-[1440px]">
        <div className="flex lg:flex-row flex-col justify-between lg:items-end gap-6">
          <SectionHeading
            eyebrow="How the game works"
            title={<>Seven steps from the street<br className="hidden sm:block" /> to the <span className="text-gold-gradient italic">top table</span>.</>}
            lead="Every mobster walks the same road. How far you get, and whether you survive, is up to you."
          />
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause the walkthrough' : 'Play the walkthrough'}
              className="flex items-center gap-2 px-4 border border-white/15 hover:border-gold/60 rounded-full h-11 font-body text-bone/80 hover:text-gold text-sm transition-colors cursor-pointer"
            >
              {playing ? <LuPause className="w-3.5 h-3.5" /> : <LuPlay className="w-3.5 h-3.5" />}
              {playing ? 'Pause' : 'Play'}
            </button>
            <ArrowButton label="Previous step" onClick={() => pick(active - 1)}><LuChevronLeft className="w-5 h-5" /></ArrowButton>
            <ArrowButton label="Next step" onClick={() => pick(active + 1)}><LuChevronRight className="w-5 h-5" /></ArrowButton>
          </div>
        </div>

        <div ref={boxRef} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
          {/* ---------- Rail ---------- */}
          <div className="relative mt-10 lg:mt-12">
            <span className="hidden lg:block top-6 right-[7.14%] left-[7.14%] absolute bg-white/10 h-px" />
            <span
              className="hidden lg:block top-6 left-[7.14%] absolute bg-gradient-to-r from-gold/40 to-gold h-px transition-[width] duration-700 ease-out"
              style={{ width: `${(active / (total - 1)) * 85.72}%` }}
            />
            <ol
              ref={railRef}
              className="relative flex lg:grid lg:grid-cols-7 gap-2 lg:gap-0 -mx-5 sm:-mx-8 lg:mx-0 px-5 sm:px-8 lg:px-0 pb-2 overflow-x-auto lg:overflow-visible [scrollbar-width:none]"
            >
              {HOW_IT_WORKS.map((s, i) => {
                const StepIcon = ICONS[i]
                const done = i < active
                const current = i === active
                return (
                  <li key={s.title} className="shrink-0">
                    <button
                      onClick={() => pick(i)}
                      aria-current={current ? 'step' : undefined}
                      aria-label={`Step ${i + 1}: ${s.title}`}
                      className="group flex flex-col items-center gap-3 px-1 w-28 lg:w-full text-center cursor-pointer"
                    >
                      <span
                        className={`relative flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500 ${current
                          ? 'border-gold bg-gold text-ink shadow-[0_0_0_6px_rgba(212,166,74,0.15),0_0_40px_rgba(212,166,74,0.45)]'
                          : done
                            ? 'border-gold/60 bg-ink-2 text-gold'
                            : 'border-white/15 bg-ink-2 text-smoke group-hover:border-gold/50 group-hover:text-bone'
                          }`}
                      >
                        {done ? <LuCheck className="w-5 h-5" /> : <StepIcon className="w-5 h-5" />}
                      </span>
                      <span className={`block caps whitespace-nowrap tabular-nums transition-colors ${current ? 'text-gold' : 'text-smoke/70 group-hover:text-bone/80'}`}>
                        {pad(i + 1)} · {s.kicker}
                      </span>
                      {/* Timer under the active stop */}
                      <span className="block bg-white/10 rounded-full w-12 h-0.5 overflow-hidden">
                        {current ? (
                          <span
                            key={`${active}-${running}`}
                            className="block bg-gold h-full origin-left"
                            style={running ? { animation: `step-fill ${STEP_MS}ms linear forwards` } : { transform: 'scaleX(1)' }}
                          />
                        ) : (
                          <span className={`block h-full bg-gold/60 origin-left ${done ? 'scale-x-100' : 'scale-x-0'}`} />
                        )}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* ---------- Stage ---------- */}
          <div className="relative grid lg:grid-cols-[1.15fr_1fr] bg-ink-2 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] mt-8 border border-white/10 rounded-3xl overflow-hidden">
            <span className="top-0 z-10 absolute inset-x-16 bg-gradient-to-r from-transparent via-gold/50 to-transparent h-px" />

            {/* Visual */}
            <div className="relative bg-ink min-h-[260px] sm:min-h-[340px] lg:min-h-[460px] overflow-hidden">
              {HOW_IT_WORKS.map((s, i) => (
                <img
                  key={s.title}
                  src={s.image}
                  alt=""
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out ${i === active ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
                />
              ))}
              {/* Blend into the copy panel (right on desktop, bottom on mobile) */}
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-ink-2" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />

              <div className="bottom-6 left-6 lg:left-8 absolute flex items-end gap-3">
                <span
                  key={active}
                  className="font-display font-black text-[5rem] lg:text-[6.5rem] text-transparent leading-[0.8] pop-in"
                  style={{ WebkitTextStroke: '1.5px rgba(240,205,125,0.9)' }}
                >
                  {pad(active + 1)}
                </span>
                <span className="mb-1.5 caps text-bone/70 tabular-nums">of {pad(total)}</span>
              </div>
            </div>

            {/* Copy */}
            <div className="relative flex flex-col p-6 sm:p-10 lg:p-12">
              <div key={active} className="pop-in">
                <div className="flex items-center gap-3">
                  <span className="flex justify-center items-center bg-gold/10 border border-gold/30 rounded-xl w-10 h-10 text-gold">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="eyebrow text-gold">{step.kicker}</span>
                </div>
                <h3 className="mt-5 font-display font-bold text-bone text-3xl sm:text-4xl leading-tight">{step.title}</h3>
                <p className="mt-4 font-body text-smoke text-base sm:text-lg leading-relaxed">{step.body}</p>

                <ul className="gap-2 grid mt-7">
                  {step.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 bg-white/[0.03] px-4 py-3 border border-white/[0.07] rounded-xl font-body text-bone/85 text-sm">
                      <span className="flex justify-center items-center bg-gold/15 rounded-full w-5 h-5 text-gold shrink-0">
                        <LuCheck className="w-3 h-3" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-between items-center gap-4 mt-auto pt-8">
                <span className="font-body text-smoke/70 text-sm tabular-nums shrink-0">
                  Step {active + 1} of {total}
                </span>
                {active < total - 1 ? (
                  <button
                    onClick={() => pick(active + 1)}
                    className="group flex items-center gap-2 min-w-0 font-body font-semibold text-bone hover:text-gold text-sm transition-colors cursor-pointer"
                  >
                    <span className="truncate">Next: {HOW_IT_WORKS[active + 1].title}</span>
                    <LuChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 shrink-0" />
                  </button>
                ) : (
                  <button
                    onClick={() => pick(0)}
                    className="flex items-center gap-2 font-body font-semibold text-gold hover:text-gold-2 text-sm transition-colors cursor-pointer"
                  >
                    Start again
                    <LuChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ArrowButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="flex justify-center items-center border border-white/15 hover:border-gold/60 rounded-full w-11 h-11 text-bone/80 hover:text-gold transition-colors cursor-pointer"
    >
      {children}
    </button>
  )
}
