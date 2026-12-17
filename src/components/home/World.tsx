import { GAME_IMAGES, RANKS, RANK_UNLOCKS, REGIONS, TRANSPORT } from '../../consts/Game'
import Reveal, { SectionHeading } from './Reveal'

export function World() {
  return (
    <section id="world" className="relative bg-ink-2 py-24 lg:py-36 overflow-hidden scroll-mt-20">
      <img src={GAME_IMAGES.travel2} alt="" className="absolute inset-0 opacity-15 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-2 via-ink-2/80 to-ink-2" />

      <div className="relative mx-auto px-5 sm:px-8 max-w-[1440px]">
        <SectionHeading
          eyebrow="The world"
          title={<>Three regions. <span className="text-gold-gradient italic">Eleven cities.</span><br className="hidden sm:block" /> One territory war.</>}
          lead="Where you stand matters. You can only hit players in your city, prices differ by location, and each family picks a home city it can never move."
        />

        <div className="gap-5 grid md:grid-cols-3 mt-14 lg:mt-20">
          {REGIONS.map((r, i) => (
            <Reveal key={r.name} delay={i * 100}>
              <div className="bg-ink/70 backdrop-blur p-8 border border-white/10 rounded-3xl h-full">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-display font-bold text-bone text-2xl">{r.name}</h3>
                  <span className="font-body text-smoke text-xs">{r.cities.length} cities</span>
                </div>
                <ul className="space-y-0 mt-6">
                  {r.cities.map((c) => (
                    <li key={c} className="flex justify-between items-center py-3 border-white/5 last:border-0 border-b font-body text-bone/90">
                      {c}
                      <span className="bg-gold/70 rounded-full w-1.5 h-1.5" />
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-body text-smoke text-sm italic">{r.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="gap-px grid grid-cols-2 lg:grid-cols-4 bg-white/10 mt-5 border border-white/10 rounded-3xl overflow-hidden">
            {TRANSPORT.map((t) => (
              <div key={t.name} className="bg-ink/80 p-6">
                <div className="caps text-smoke">{t.name}</div>
                <div className="flex items-baseline gap-3 mt-2">
                  <span className="font-display font-bold text-bone text-2xl">{t.time}</span>
                  <span className="font-body text-gold text-sm">{t.cost}</span>
                </div>
                <div className="mt-1 font-body text-xs text-smoke/60">cooldown · ticket</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function RankLadder() {
  return (
    <section id="ranks" className="bg-ink py-24 lg:py-32 overflow-hidden scroll-mt-20">
      <div className="mx-auto px-5 sm:px-8 max-w-[1440px]">
        <SectionHeading
          eyebrow="The ladder"
          title={<>30 ranks. Only one <span className="text-gold-gradient italic">Godfather</span>.</>}
          lead="Rank XP comes from everything you do: crimes, car thefts, smuggling, travel, races, kills and jailbreaks. Higher ranks unlock more of the game."
        />
      </div>

      <Reveal delay={100}>
        <p className="mx-auto mt-10 px-5 sm:px-8 max-w-[1440px] caps text-smoke/60">Scroll the ladder →</p>
        <div className="mt-4 overflow-x-auto [scrollbar-width:none] [mask-image:linear-gradient(90deg,black_85%,transparent)]">
          <ol className="flex items-end gap-2 px-5 sm:px-8 xl:pl-[max(2rem,calc((100vw-1440px)/2+2rem))] pr-24 pb-4 w-max">
            {RANKS.map((r, i) => {
              const unlock = RANK_UNLOCKS[r]
              const h = 48 + i * 7
              const top = i === RANKS.length - 1
              return (
                <li key={r} className="group flex flex-col items-center w-[86px] shrink-0">
                  <div className={`h-12 mb-2 flex items-end text-center font-body text-[11px] leading-tight ${unlock ? 'text-gold' : 'text-transparent'}`}>
                    {unlock ?? '·'}
                  </div>
                  <div
                    className={`w-full rounded-t-lg border-t transition-colors ${top ? 'bg-gradient-to-t from-gold/30 to-gold border-gold-2' : unlock ? 'bg-gold/25 border-gold/70 group-hover:bg-gold/45' : 'bg-white/[0.06] border-white/20 group-hover:bg-white/15'}`}
                    style={{ height: h }}
                  />
                  <div className="mt-3 font-body text-[11px] text-smoke/60 tabular-nums">{String(i + 1).padStart(2, '0')}</div>
                  <div className={`mt-1 font-body text-[11px] text-center leading-tight whitespace-nowrap ${top ? 'text-gold font-semibold' : 'text-bone/80'}`}>{r}</div>
                </li>
              )
            })}
          </ol>
        </div>
      </Reveal>
    </section>
  )
}
