import { FAMILY_ROLES, GAME_IMAGES } from '../../consts/Game'
import Reveal, { SectionHeading } from './Reveal'

const FLOW = [
  { k: '01', title: 'Players trade $MAFIA', body: '4% buy tax, 16% sell tax on every trade.' },
  { k: '02', title: '100% goes to the Vault', body: 'Tax is swapped to BNB / PLS and locked in the protocol Vault.' },
  { k: '03', title: 'Top families get paid', body: 'The highest ranked families receive a monthly payout.' },
]

const LOWER_ROLES = ['Capo', 'Caporegime member', 'Family member']

export default function FamilyVault() {
  return (
    <section id="vault" className="bg-ink-2 py-24 lg:py-36 scroll-mt-20">
      <div className="mx-auto px-5 sm:px-8 max-w-[1440px]">
        <SectionHeading
          eyebrow="Families & the Vault"
          title={<>The family that climbs together <span className="text-gold-gradient italic">gets paid</span> together.</>}
          lead="Nobody makes it alone. Families pool their worth, protect their members and fight for a spot on the leaderboard, because that’s where the Vault pays out."
        />

        <div className="gap-5 grid lg:grid-cols-2 mt-14 lg:mt-20">
          {/* Vault flow */}
          <Reveal>
            <div className="relative p-8 lg:p-10 border border-white/10 rounded-3xl h-full overflow-hidden">
              <img src={GAME_IMAGES.vault} alt="" loading="lazy" className="absolute inset-0 opacity-25 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-br from-ink/95 via-ink/85 to-ink/60" />
              <div className="relative">
                <h3 className="font-display font-bold text-bone text-3xl">How the Vault fills</h3>
                <ol className="space-y-0 mt-8">
                  {FLOW.map((s, i) => (
                    <li key={s.k} className="relative flex gap-5 pb-8 last:pb-0">
                      {i < FLOW.length - 1 && <span className="top-11 bottom-0 left-[1.35rem] absolute bg-gradient-to-b from-gold/60 to-gold/10 w-px" />}
                      <span className="flex justify-center items-center bg-ink border border-gold/50 rounded-full w-11 h-11 font-body font-semibold text-gold text-xs shrink-0">
                        {s.k}
                      </span>
                      <div className="pt-2">
                        <div className="font-body font-semibold text-bone">{s.title}</div>
                        <div className="mt-1 font-body text-smoke text-sm">{s.body}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          {/* Family split */}
          <Reveal delay={120}>
            <div className="bg-ink p-8 lg:p-10 border border-white/10 rounded-3xl h-full">
              <h3 className="font-display font-bold text-bone text-3xl">Who takes the cut</h3>
              <p className="mt-2 font-body text-smoke text-sm">How a family’s Vault payout is split.</p>

              <div className="space-y-6 mt-8">
                {FAMILY_ROLES.map((r) => (
                  <div key={r.role}>
                    <div className="flex justify-between items-baseline">
                      <span className="font-display font-bold text-bone text-xl">{r.role}</span>
                      <span className="font-display font-bold text-gold text-2xl">{r.share}%</span>
                    </div>
                    <div className="bg-white/10 mt-2 rounded-full h-2 overflow-hidden">
                      <div className="bg-gradient-to-r from-gold/70 to-gold-2 rounded-full h-full" style={{ width: `${(r.share / 55) * 100}%` }} />
                    </div>
                    <p className="mt-2 font-body text-smoke text-xs">{r.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-white/10 border-t">
                <p className="caps text-smoke/70">Also in the family</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {LOWER_ROLES.map((r) => (
                    <span key={r} className="px-3 py-1.5 border border-white/15 rounded-full font-body text-bone/80 text-xs">{r}</span>
                  ))}
                </div>
                <p className="mt-4 font-body text-smoke text-sm">
                  Want the big seat? Kill your Don and it’s yours.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
