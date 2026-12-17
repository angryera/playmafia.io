import { useState } from 'react'
import { PRESS_LOGOS_URL } from '../../configs/Link'
import { BLOCKCHAIN_OPTIONS } from '../../consts/Blockchain'
import { FAQS, GAME_IMAGES } from '../../consts/Game'
import Reveal, { SectionHeading } from './Reveal'

const PRESS = [
  'binance.png', 'bitcoincom.png', 'coincodex.png', 'coinjournal.png', 'coinmarketcap.png',
  'cointelegraph.png', 'cryptobriefing.png', 'cryptodaily.png', 'cryptoslate.png', 'dailycoin.png',
  'dailyhodl.png', 'decrypt.png', 'theblock.png', 'thedefiant.png', 'walletinvestor.png',
]

const CHAIN_LINKS: Record<string, string> = {
  bnb: 'https://bnb.playmafia.io',
  pulsechain: 'https://pls.playmafia.io',
}

export function PressStrip() {
  const row = [...PRESS, ...PRESS]
  return (
    <section className="bg-ink py-12 border-white/10 border-b" aria-label="As featured on">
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

export function Chains() {
  return (
    <section id="chains" className="bg-ink py-24 lg:py-32 scroll-mt-20">
      <div className="mx-auto px-5 sm:px-8 max-w-[1440px]">
        <SectionHeading
          align="center"
          eyebrow="Pick your territory"
          title={<>One mob. <span className="text-gold-gradient italic">Many territories</span>.</>}
          lead="Each chain runs its own world with its own families, leaderboard and Vault."
        />
        <div className="gap-4 grid grid-cols-2 lg:grid-cols-4 mx-auto mt-14 max-w-5xl">
          {BLOCKCHAIN_OPTIONS.map((c, i) => {
            const live = !c.disabled
            const name = c.name.replace(' (Coming Soon)', '')
            const inner = (
              <>
                <img src={c.logo} alt="" className={`w-14 h-14 rounded-full object-cover ${live ? '' : 'grayscale opacity-60'}`} />
                <div className="mt-5 font-display font-bold text-bone text-xl">{name}</div>
                <div className="flex items-center gap-2 mt-2 font-body text-xs">
                  <span className={`w-2 h-2 rounded-full ${live ? 'bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400' : 'bg-smoke/50'}`} />
                  <span className={live ? 'text-emerald-300' : 'text-smoke'}>{live ? 'Live now' : 'Coming soon'}</span>
                </div>
                {live && <div className="mt-5 font-body text-gold text-sm group-hover:translate-x-1 transition-transform">Launch app →</div>}
              </>
            )
            const cls = `group flex flex-col items-center p-8 rounded-3xl border text-center transition-colors h-full ${live ? 'border-white/10 hover:border-gold/50 bg-ink-2' : 'border-dashed border-white/10'}`
            return (
              <Reveal key={c.id} delay={i * 80}>
                {live ? (
                  <a href={CHAIN_LINKS[c.id]} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="bg-ink-2 py-24 lg:py-32 scroll-mt-20">
      <div className="gap-12 lg:gap-20 grid lg:grid-cols-[0.8fr_1.2fr] mx-auto px-5 sm:px-8 max-w-[1440px]">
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
                    className="flex justify-between items-center gap-6 py-6 w-full text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-bone text-xl sm:text-2xl">{f.q}</span>
                    <span className={`flex justify-center items-center border rounded-full w-9 h-9 shrink-0 text-lg transition-all ${isOpen ? 'rotate-45 border-gold text-gold' : 'border-white/20 text-bone'}`}>+</span>
                  </button>
                  <div className={`grid transition-all duration-500 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <p className="pr-12 pb-6 overflow-hidden font-body text-smoke leading-relaxed">{f.a}</p>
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
    <section className="relative grain bg-ink py-32 lg:py-48 overflow-hidden">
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
        <div className="flex flex-wrap justify-center items-center gap-4 mt-10">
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
