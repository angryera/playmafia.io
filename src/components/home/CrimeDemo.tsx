import { useEffect, useState } from 'react'
import { DEMO_CRIMES, RANKS, RANK_UNLOCKS, type Crime } from '../../consts/Game'
import Reveal, { SectionHeading } from './Reveal'

// Demo timings are compressed: seconds here stand in for minutes in-game.
const COOLDOWN_MS = 3000 // 15 min in-game
const JAIL_MS = 6000 // 22.5 min in-game
const XP_PER_RANK = 60
const BRIBE_COST = 25

type LogEntry = { id: number; ok: boolean; text: string }

const fmt = (n: number) => `$${n.toLocaleString('en-US')}`

interface CrimeDemoProps {
  onPlay: () => void
}

export default function CrimeDemo({ onPlay }: CrimeDemoProps) {
  const [cash, setCash] = useState(0)
  const [xp, setXp] = useState(0)
  const [cooldownUntil, setCooldownUntil] = useState(0)
  const [jailUntil, setJailUntil] = useState(0)
  const [log, setLog] = useState<LogEntry[]>([])
  const [now, setNow] = useState(() => Date.now())

  // Tick only while a timer is running
  const busy = now < cooldownUntil || now < jailUntil
  useEffect(() => {
    if (!busy) return
    const t = setInterval(() => setNow(Date.now()), 100)
    return () => clearInterval(t)
  }, [busy])

  const rankIndex = Math.min(Math.floor(xp / XP_PER_RANK), RANKS.length - 1)
  const rank = RANKS[rankIndex]
  const nextRank = RANKS[rankIndex + 1]
  const rankProgress = ((xp % XP_PER_RANK) / XP_PER_RANK) * 100
  const nextUnlock = RANKS.slice(rankIndex + 1).find((r) => RANK_UNLOCKS[r])

  const inJail = now < jailUntil
  const onCooldown = !inJail && now < cooldownUntil
  const jailLeft = Math.max(0, jailUntil - now)
  const cdLeft = Math.max(0, cooldownUntil - now)

  const push = (entry: Omit<LogEntry, 'id'>) =>
    setLog((l) => [{ ...entry, id: Date.now() + Math.random() }, ...l].slice(0, 5))

  const commit = (crime: Crime) => {
    if (inJail || onCooldown) return
    const t = Date.now()
    setNow(t)
    setCooldownUntil(t + COOLDOWN_MS)
    if (Math.random() < crime.chance) {
      setCash((c) => c + crime.reward)
      setXp((x) => x + crime.xp)
      push({ ok: true, text: `${crime.name}: success. +${fmt(crime.reward)}, +${crime.xp} XP` })
    } else {
      setJailUntil(t + JAIL_MS)
      push({ ok: false, text: `${crime.name}: busted. Off to jail.` })
    }
  }

  const bribe = () => {
    if (!inJail || cash < BRIBE_COST) return
    setCash((c) => c - BRIBE_COST)
    setJailUntil(0)
    setCooldownUntil(0)
    setNow(Date.now())
    push({ ok: true, text: `Bribed the guard for ${fmt(BRIBE_COST)}. You're out.` })
  }

  const reset = () => {
    setCash(0); setXp(0); setCooldownUntil(0); setJailUntil(0); setLog([])
  }

  return (
    <section id="try-it" className="relative bg-ink-2 py-24 lg:py-36 overflow-hidden scroll-mt-20">
      <div className="top-1/2 left-1/2 absolute bg-gold/10 blur-[140px] rounded-full w-[900px] h-[600px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative items-center gap-14 lg:gap-20 grid lg:grid-cols-[1fr_1.15fr] mx-auto px-5 sm:px-8 max-w-[1440px]">
        <div>
          <SectionHeading
            eyebrow="Try it, right here"
            title={<>Your first job is <span className="text-gold-gradient italic">waiting</span>.</>}
            lead="This is the core loop in miniature. Pick a crime, roll the dice, collect cash and XP, and try to stay out of jail. In the real game every attempt is an on-chain transaction."
          />
          <Reveal delay={150}>
            <ul className="space-y-3 mt-10 font-body text-smoke text-sm">
              <li className="flex gap-3"><span className="text-gold">→</span> Riskier crimes pay more, but fail more often.</li>
              <li className="flex gap-3"><span className="text-gold">→</span> Failure means jail time. Wait it out or bribe your way out.</li>
              <li className="flex gap-3"><span className="text-gold">→</span> XP ranks you up and unlocks new ways to earn.</li>
            </ul>
            <p className="mt-8 font-body text-smoke/60 text-xs">
              Demo only. Odds and payouts are the starting values from the game docs, and the timers are sped up.
            </p>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="relative bg-ink/80 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] backdrop-blur border border-white/10 rounded-3xl overflow-hidden">
            {/* Window chrome */}
            <div className="flex justify-between items-center bg-white/[0.03] px-6 py-4 border-white/10 border-b">
              <div className="flex items-center gap-3">
                <img src="/assets/imgs/logo.png" alt="" className="rounded-full w-7 h-7" />
                <span className="font-display font-bold text-bone">Crimes</span>
                <span className="font-body text-smoke text-xs">· Chicago</span>
              </div>
              <button onClick={reset} className="font-body text-smoke hover:text-bone text-xs transition-colors cursor-pointer">
                Reset
              </button>
            </div>

            {/* Player stats */}
            <div className="grid grid-cols-3 border-white/10 border-b">
              <Stat label="Cash" value={fmt(cash)} />
              <Stat label="Rank" value={rank} border />
              <Stat label="XP" value={String(xp)} border />
            </div>
            <div className="px-6 pt-4 pb-5 border-white/10 border-b">
              <div className="flex justify-between mb-2 font-body text-smoke text-xs">
                <span>{nextRank ? `Next: ${nextRank}` : 'Top rank reached'}</span>
                {nextUnlock && <span>Unlocks <span className="text-gold">{RANK_UNLOCKS[nextUnlock]}</span> at {nextUnlock}</span>}
              </div>
              <div className="bg-white/10 rounded-full h-1.5 overflow-hidden">
                <div className="bg-gradient-to-r from-gold to-gold-2 rounded-full h-full transition-all duration-500" style={{ width: `${rankProgress}%` }} />
              </div>
            </div>

            {/* Crimes */}
            <div className="relative p-4 sm:p-6">
              <div className="gap-3 grid sm:grid-cols-2">
                {DEMO_CRIMES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => commit(c)}
                    disabled={inJail || onCooldown}
                    className="group bg-white/[0.03] hover:bg-gold/10 disabled:opacity-40 p-4 border border-white/10 hover:border-gold/50 disabled:hover:border-white/10 rounded-2xl text-left transition-all disabled:cursor-not-allowed cursor-pointer disabled:hover:bg-white/[0.03]"
                  >
                    <div className="font-body font-semibold text-bone text-sm">{c.name}</div>
                    <div className="flex justify-between items-center mt-3">
                      <span className="font-body text-smoke text-xs tabular-nums">{Math.round(c.chance * 100)}% success</span>
                      <span className="font-display font-bold text-gold">{fmt(c.reward)}</span>
                    </div>
                    <div className="bg-white/10 mt-2 rounded-full h-1 overflow-hidden">
                      <div className="bg-bone/40 h-full" style={{ width: `${c.chance * 100}%` }} />
                    </div>
                  </button>
                ))}
              </div>

              {onCooldown && (
                <p className="mt-4 font-body text-smoke text-xs text-center">
                  Lying low… next crime in {(cdLeft / 1000).toFixed(1)}s <span className="text-smoke/50">(15 min in-game)</span>
                </p>
              )}

              {inJail && (
                <div className="z-10 absolute inset-0 flex flex-col justify-center items-center bg-ink/90 backdrop-blur-sm p-6 text-center pop-in">
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent 0 38px, #f2ebdd 38px 42px)' }}
                  />
                  <p className="relative eyebrow text-red-400">Busted</p>
                  <p className="relative mt-2 font-display font-bold text-bone text-3xl">You're in jail</p>
                  <p className="relative mt-2 font-body text-smoke text-sm">
                    Released in {(jailLeft / 1000).toFixed(1)}s <span className="text-smoke/50">(22.5 min in-game)</span>
                  </p>
                  <button
                    onClick={bribe}
                    disabled={cash < BRIBE_COST}
                    className="relative bg-bone hover:bg-gold disabled:opacity-40 mt-5 px-5 py-2.5 rounded-full font-body font-semibold text-ink text-sm transition-colors disabled:cursor-not-allowed cursor-pointer"
                  >
                    {cash < BRIBE_COST ? `Bribe needs ${fmt(BRIBE_COST)}` : `Bribe the guard (${fmt(BRIBE_COST)})`}
                  </button>
                </div>
              )}
            </div>

            {/* Activity log */}
            <div className="bg-black/30 px-6 py-4 border-white/10 border-t min-h-[132px]">
              {log.length === 0 ? (
                <p className="font-body text-smoke/60 text-xs">Pick a crime to start your career.</p>
              ) : (
                <ul className="space-y-1.5">
                  {log.map((e, i) => (
                    <li key={e.id} className={`font-mono text-xs ${i === 0 ? 'pop-in' : ''} ${e.ok ? 'text-bone/80' : 'text-red-400'}`} style={{ opacity: 1 - i * 0.17 }}>
                      {e.ok ? '✓' : '✕'} {e.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {rankIndex >= 2 && (
            <div className="flex sm:flex-row flex-col justify-between items-center gap-4 bg-gold/10 mt-5 px-6 py-4 border border-gold/30 rounded-2xl pop-in">
              <p className="font-body text-bone text-sm">
                You made <span className="font-semibold text-gold">{rank}</span>. Ready to do it for real?
              </p>
              <button onClick={onPlay} className="bg-gold hover:bg-gold-2 px-5 py-2.5 rounded-full font-body font-semibold text-ink text-sm whitespace-nowrap transition-colors cursor-pointer">
                Create your mobster
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Stat({ label, value, border }: { label: string; value: string; border?: boolean }) {
  return (
    <div className={`px-6 py-4 ${border ? 'border-l border-white/10' : ''}`}>
      <div className="caps text-smoke">{label}</div>
      <div key={value} className="mt-1 font-display font-bold text-bone text-lg sm:text-xl truncate tabular-nums pop-in">{value}</div>
    </div>
  )
}
