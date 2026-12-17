import { useState } from 'react'
import { PRESS_LOGOS_URL } from '../../configs/Link'
import { LuArrowUpRight, LuLandmark, LuLock, LuTrophy, LuUsers } from 'react-icons/lu'
import { CHAIN_LINKS } from '../../consts/Nav'
import { trackClick } from '../../helpers/track'
import { FAQS, GAME_IMAGES } from '../../consts/Game'
import Reveal, { SectionHeading } from './Reveal'

const PRESS = [
  'binance.png', 'bitcoincom.png', 'coincodex.png', 'coinjournal.png', 'coinmarketcap.png',
  'cointelegraph.png', 'cryptobriefing.png', 'cryptodaily.png', 'cryptoslate.png', 'dailycoin.png',
  'dailyhodl.png', 'decrypt.png', 'theblock.png', 'thedefiant.png', 'walletinvestor.png',
]

export function PressStrip() {
  const row = [...PRESS, ...PRESS]
  return (
    <section className="bg-ink py-8 border-white/10 border-b" aria-label="As featured on">
      <p className="mb-8 eyebrow text-smoke/70 text-center">As featured on</p>
      <div className="relative overflow-hidden marquee [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex items-center gap-14 w-max marquee-track">
          {row.map((logo, i) => (
            <img
              key={i}
              src={`${PRESS_LOGOS_URL}/${logo}`}
              alt={i < PRESS.length ? logo.replace('.png', '') : ''}
              aria-hidden={i >= PRESS.length}
              loading="lazy"
              className="opacity-60 hover:opacity-100 grayscale hover:grayscale-0 w-auto h-10 md:h-12 transition-all"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

type Territory = {
  id: string
  name: string
  logo: string
  href?: string
  accent: string
  currency?: string
  note: string
}

const TERRITORIES: Territory[] = [
  { ...CHAIN_LINKS[0], accent: '#F0B90B', currency: 'BNB', note: 'The original territory. Where it all started.' },
  { ...CHAIN_LINKS[1], accent: '#E040FB', currency: 'PLS', note: 'A second city of families, with its own leaderboard.' },
  { ...CHAIN_LINKS[2], accent: '#C6F432', note: 'Territory unclaimed. Families are scouting it.' },
  { ...CHAIN_LINKS[3], accent: '#836EF9', note: 'Territory unclaimed. Families are scouting it.' },
]

const PER_CHAIN = [
  { icon: LuUsers, label: 'Its own families' },
  { icon: LuTrophy, label: 'Its own leaderboard' },
  { icon: LuLandmark, label: 'Its own Vault' },
]

export function Chains() {
  const live = TERRITORIES.filter((t) => t.href)
  const soon = TERRITORIES.filter((t) => !t.href)

  return (
    <section id="chains" className="relative bg-ink py-16 lg:py-24 overflow-hidden scroll-mt-20">
      <div className="top-0 right-0 absolute bg-gold/[0.05] blur-[160px] rounded-full w-[800px] h-[600px] pointer-events-none" />

      <div className="relative gap-10 lg:gap-14 grid lg:grid-cols-[0.85fr_2fr] mx-auto px-5 sm:px-8 max-w-[1440px]">
        {/* Intro */}
        <div className="lg:top-28 lg:sticky self-start">
          <SectionHeading
            eyebrow="Pick your territory"
            title={<>One mob. <span className="text-gold-gradient italic">Many territories</span>.</>}
            lead="Every chain runs a world of its own. Pick where you want to make your name."
          />
          <Reveal delay={120}>
            <ul className="space-y-2 mt-8">
              {PER_CHAIN.map(({ icon: I, label }) => (
                <li key={label} className="flex items-center gap-3 font-body text-bone/85 text-sm">
                  <span className="flex justify-center items-center bg-gold/10 border border-gold/25 rounded-lg w-8 h-8 text-gold">
                    <I className="w-4 h-4" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-body text-smoke/80 text-sm leading-relaxed">
              One wallet can play on every chain. Your mobster, rank and family stay on the chain where you made them.
            </p>
          </Reveal>
        </div>

        {/* Territories */}
        <div className="gap-4 grid">
          <div className="gap-4 grid sm:grid-cols-2">
            {live.map((t, i) => (
              <Reveal key={t.id} delay={i * 90}>
                <a
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackClick('chains_click', 'launch_app', t.id, 'Launch App Clicked', { chain: t.id, source: 'territories' })}
                  className="group relative flex flex-col bg-ink-2 p-7 sm:p-8 border border-white/10 hover:border-white/25 rounded-3xl h-full overflow-hidden transition-all hover:-translate-y-1 duration-300"
                  style={{ ['--accent' as string]: t.accent }}
                >
                  {/* Chain-tinted glow + oversized watermark logo */}
                  <span className="-top-24 -right-24 absolute opacity-25 group-hover:opacity-40 blur-[80px] rounded-full w-72 h-72 transition-opacity" style={{ background: t.accent }} />
                  <img src={t.logo} alt="" className="-right-10 -bottom-10 absolute opacity-[0.07] group-hover:opacity-[0.12] w-56 h-56 group-hover:rotate-6 transition-all duration-700" />
                  <span className="top-0 absolute inset-x-10 h-px" style={{ background: `linear-gradient(90deg, transparent, ${t.accent}99, transparent)` }} />

                  <div className="relative flex justify-between items-start">
                    <img src={t.logo} alt="" className="shadow-[0_10px_30px_-10px_var(--accent)] rounded-2xl ring-1 ring-white/15 w-16 h-16 object-cover" />
                    <span className="flex items-center gap-2 bg-emerald-400/10 px-3 py-1.5 border border-emerald-400/30 rounded-full font-body font-medium text-emerald-300 text-xs">
                      <span className="relative flex w-1.5 h-1.5">
                        <span className="absolute inset-0 bg-emerald-400 rounded-full animate-ping" />
                        <span className="relative bg-emerald-400 rounded-full w-1.5 h-1.5" />
                      </span>
                      Live now
                    </span>
                  </div>

                  <h3 className="relative mt-8 font-display font-bold text-bone text-3xl">{t.name}</h3>
                  <p className="relative mt-2 font-body text-smoke text-sm leading-relaxed">{t.note}</p>

                  <dl className="relative gap-3 grid grid-cols-2 mt-6">
                    <div className="bg-white/[0.03] px-4 py-3 border border-white/[0.07] rounded-xl">
                      <dt className="caps text-smoke/70">Paid in</dt>
                      <dd className="mt-1 font-display font-bold text-bone text-lg">{t.currency}</dd>
                    </div>
                    <div className="bg-white/[0.03] px-4 py-3 border border-white/[0.07] rounded-xl">
                      <dt className="caps text-smoke/70">Payouts</dt>
                      <dd className="mt-1 font-display font-bold text-bone text-lg">Monthly</dd>
                    </div>
                  </dl>

                  <span className="relative flex justify-between items-center bg-white/[0.04] group-hover:bg-gold mt-7 px-5 py-3.5 border border-white/10 group-hover:border-gold rounded-full font-body font-semibold text-bone group-hover:text-ink text-sm transition-colors">
                    Launch {t.name}
                    <LuArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="gap-4 grid sm:grid-cols-2">
            {soon.map((t, i) => (
              <Reveal key={t.id} delay={180 + i * 90}>
                <div className="relative flex items-center gap-4 p-5 border border-white/15 border-dashed rounded-2xl h-full overflow-hidden">
                  <span
                    className="absolute inset-0 opacity-[0.04] pointer-events-none"
                    style={{ backgroundImage: 'repeating-linear-gradient(135deg, #fff 0 1px, transparent 1px 12px)' }}
                  />
                  <span className="relative shrink-0">
                    <img src={t.logo} alt="" className="opacity-60 rounded-xl w-12 h-12 object-cover grayscale" />
                    <span className="-right-1.5 -bottom-1.5 absolute flex justify-center items-center bg-ink border border-white/15 rounded-full w-6 h-6 text-smoke">
                      <LuLock className="w-3 h-3" />
                    </span>
                  </span>
                  <span className="relative min-w-0">
                    <span className="block font-display font-bold text-bone/80 text-lg">{t.name}</span>
                    <span className="block font-body text-smoke/80 text-xs">{t.note}</span>
                  </span>
                  <span className="relative ml-auto px-2.5 py-1 border border-white/15 rounded-full text-smoke caps shrink-0">Soon</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="bg-ink-2 py-16 lg:py-20 scroll-mt-20">
      <div className="gap-10 lg:gap-16 grid lg:grid-cols-[0.8fr_1.2fr] mx-auto px-5 sm:px-8 max-w-[1440px]">
        <div>
          <SectionHeading eyebrow="Questions" title={<>Before you <span className="text-gold-gradient italic">take the oath</span>.</>} />
          <Reveal delay={100}>
            <p className="mt-6 font-body text-smoke">
              Still unsure? Read the full{' '}
              <a href="https://docs.playmafia.io" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-2 underline underline-offset-4">game docs</a>
              {' '}or ask the family on{' '}
              <a href="https://t.me/playmafiaio" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-2 underline underline-offset-4">Telegram</a>.
            </p>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <div className="border-white/10 border-t">
            {FAQS.map((f, i) => {
              const isOpen = open === i
              return (
                <div key={f.q} className="border-white/10 border-b">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex justify-between items-center gap-6 py-5 w-full text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-bone text-xl sm:text-2xl">{f.q}</span>
                    <span className={`flex justify-center items-center border rounded-full w-9 h-9 shrink-0 text-lg transition-all ${isOpen ? 'rotate-45 border-gold text-gold' : 'border-white/20 text-bone'}`}>+</span>
                  </button>
                  <div className={`grid transition-all duration-500 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <p className="pr-12 pb-5 overflow-hidden font-body text-smoke leading-relaxed">{f.a}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function FinalCta({ onPlay, onTrailer }: { onPlay: () => void; onTrailer: () => void }) {
  return (
    <section className="relative grain bg-ink py-20 lg:py-28 overflow-hidden">
      <img src={GAME_IMAGES.fire} alt="" loading="lazy" className="absolute inset-0 opacity-40 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink" />
      <Reveal className="relative mx-auto px-5 max-w-4xl text-center">
        <p className="eyebrow text-gold">A family awaits you</p>
        <h2 className="mt-6 font-display font-black text-bone text-5xl sm:text-7xl leading-[0.95] tracking-tight">
          Everyone starts<br />as a <span className="text-gold-gradient italic">Nobody</span>.
        </h2>
        <p className="mx-auto mt-8 max-w-xl font-body text-smoke text-lg">
          Seven days of protection. Thirty ranks to climb. One seat at the top.
        </p>
        <div className="flex flex-wrap justify-center items-center gap-4 mt-8">
          <button onClick={onPlay} className="bg-gold hover:bg-gold-2 shadow-[0_10px_40px_-10px_rgba(212,166,74,0.6)] px-9 py-4 rounded-full font-body font-semibold text-ink transition-all hover:-translate-y-0.5 cursor-pointer">
            Create your mobster
          </button>
          <button onClick={onTrailer} className="px-9 py-4 border border-bone/25 hover:border-gold rounded-full font-body font-semibold text-bone hover:text-gold transition-colors cursor-pointer">
            Watch the trailer
          </button>
        </div>
      </Reveal>
    </section>
  )
}
