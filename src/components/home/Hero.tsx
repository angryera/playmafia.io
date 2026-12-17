import { useEffect, useState } from 'react'
import { FaPlay } from 'react-icons/fa6'
import { SLIDES_DATA } from '../../consts/Slides'

const HERO_STATS = [
  { value: '30', label: 'Ranks to climb' },
  { value: '11', label: 'Cities, 3 regions' },
  { value: '2', label: 'Chains live' },
  { value: 'Monthly', label: 'Vault payouts' },
]

// A curated subset of the carousel art for the hero backdrop
const HERO_SLIDES = [7, 2, 0, 16, 9].map((i) => SLIDES_DATA[i])

interface HeroProps {
  onPlay: () => void
  onTrailer: () => void
}

export default function Hero({ onPlay, onTrailer }: HeroProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), 7000)
    return () => clearInterval(t)
  }, [])

  const active = HERO_SLIDES[index]

  return (
    <section className="relative grain flex flex-col bg-ink min-h-[100svh] overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ${i === index ? 'opacity-100' : 'opacity-0'}`}
          >
            <div
              key={i === index ? `on-${index}` : 'off'}
              className={`absolute inset-0 bg-cover bg-center ${i === index ? 'ken-burns' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>

      {/* Copy */}
      <div className="z-10 relative flex flex-1 items-center mx-auto px-5 sm:px-8 pt-40 pb-16 w-full max-w-[1440px]">
        <div className="max-w-4xl">
          <p className="flex items-center gap-3 mb-6 eyebrow text-gold">
            <span className="bg-gold w-10 h-px" />
            Play &amp; earn on-chain
          </p>
          <h1 className="font-display font-black text-bone text-5xl sm:text-7xl lg:text-[6.5rem] leading-[0.95] tracking-tight [text-wrap:wrap]">
            Start a Nobody.
            <br />
            <span className="text-gold-gradient italic">Die a Godfather.</span>
          </h1>
          <p className="mt-8 max-w-xl font-body text-smoke text-lg sm:text-xl leading-relaxed">
            A strategy game where every crime, deal and bullet lives on the blockchain.
            Climb 30 ranks, build a family, and fight for a share of the Vault.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-10">
            <button
              onClick={onPlay}
              className="bg-gold hover:bg-gold-2 shadow-[0_10px_40px_-10px_rgba(212,166,74,0.6)] px-8 py-4 rounded-full font-body font-semibold text-ink transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              Create your mobster
            </button>
            <button
              onClick={onTrailer}
              className="group flex items-center gap-3 px-2 py-4 font-body font-semibold text-bone cursor-pointer"
            >
              <span className="flex justify-center items-center border border-bone/30 group-hover:border-gold rounded-full w-12 h-12 group-hover:text-gold transition-colors">
                <FaPlay className="ml-0.5 w-3.5 h-3.5" />
              </span>
              Watch the trailer
            </button>
          </div>

          <p key={active.id} className="mt-10 font-body text-bone/50 text-sm italic pop-in">
            “{active.title}”
          </p>
        </div>
      </div>

      {/* Stats strip */}
      <div className="z-10 relative border-white/10 border-t">
        <div className="grid grid-cols-2 lg:grid-cols-4 mx-auto px-5 sm:px-8 max-w-[1440px]">
          {HERO_STATS.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 lg:py-8 ${i % 2 === 1 ? 'pl-6 border-l border-white/10' : ''} ${i >= 2 ? 'border-t lg:border-t-0 border-white/10' : ''} ${i === 2 ? 'lg:pl-6 lg:border-l' : ''}`}
            >
              <div className="font-display font-bold text-bone text-3xl sm:text-4xl">{s.value}</div>
              <div className="mt-1.5 caps text-smoke">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
