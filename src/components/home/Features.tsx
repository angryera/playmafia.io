import { GAME_IMAGES } from '../../consts/Game'
import Reveal, { SectionHeading } from './Reveal'

const FEATURES = [
  {
    title: 'Own the casino',
    body: 'Fund a roulette table, set the limits and earn on every losing bet. If a player hits a win your pool can’t cover, the table is theirs.',
    tag: 'Roulette · Slots · Jackpot · Bookmaker',
    image: GAME_IMAGES.casino,
    span: 'lg:col-span-2 lg:row-span-2',
    big: true,
  },
  {
    title: 'Smuggle for profit',
    body: 'Booze and narcotics prices shift every 10 minutes. Know the routes, beat the market.',
    tag: 'Unlocks at Cloak',
    image: GAME_IMAGES.smuggle,
    span: 'lg:col-span-2',
  },
  {
    title: 'Organized crime',
    body: 'Team up with three other players for the biggest scores in the game.',
    tag: 'Every 48 h',
    image: GAME_IMAGES.friends,
    span: '',
  },
  {
    title: 'Gear up',
    body: 'Weapons, armor and transport. The right kit decides who walks away.',
    tag: 'The shop',
    image: GAME_IMAGES.arsenal,
    span: '',
  },
  {
    title: 'Build your empire',
    body: 'Buy and upgrade buildings and bullet factories that work for you while you sleep.',
    tag: 'Properties',
    image: GAME_IMAGES.build,
    span: 'lg:col-span-2',
  },
  {
    title: 'Jail & bust outs',
    body: 'Get caught and you’re stuck. Bribe the guards or hope a friend busts you out.',
    tag: 'Social',
    image: GAME_IMAGES.jail,
    span: 'lg:col-span-2',
  },
]

export default function Features() {
  return (
    <section id="features" className="bg-ink py-24 lg:py-36 scroll-mt-20">
      <div className="mx-auto px-5 sm:px-8 max-w-[1440px]">
        <div className="flex lg:flex-row flex-col justify-between lg:items-end gap-8">
          <SectionHeading
            eyebrow="More ways to make it"
            title={<>An underworld with<br className="hidden sm:block" /> a <span className="text-gold-gradient italic">hundred hustles</span>.</>}
          />
          <Reveal delay={100} className="max-w-sm">
            <p className="font-body text-smoke leading-relaxed">
              Crimes are only the beginning. Rank up and the whole city opens up: tables to own, routes to run, crews to join.
            </p>
          </Reveal>
        </div>

        <div className="gap-4 lg:gap-5 grid sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[260px] mt-14 lg:mt-20">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 70} className={`${f.span} min-h-[260px]`}>
              <article className="group relative border border-white/10 hover:border-gold/40 rounded-3xl h-full overflow-hidden transition-colors">
                <img
                  src={f.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
                <div className="relative flex flex-col justify-end p-6 lg:p-8 h-full">
                  <span className="self-start bg-ink/60 backdrop-blur mb-auto px-3 py-1 border border-white/15 rounded-full caps text-bone/85">
                    {f.tag}
                  </span>
                  <h3 className={`font-display font-bold text-bone ${f.big ? 'text-4xl lg:text-5xl' : 'text-2xl'}`}>{f.title}</h3>
                  <p className={`mt-2 font-body text-smoke leading-relaxed ${f.big ? 'text-base max-w-md' : 'text-sm'}`}>{f.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
