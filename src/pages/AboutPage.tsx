export default function AboutPage() {
  return (
    <div className="px-4 md:px-8 pt-20 min-h-screen">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 font-bold text-4xl md:text-6xl">About MAFIA</h1>
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>
            Welcome to the ultimate criminal underworld experience. MAFIA is a strategic 
            multiplayer game where players build their criminal empire, form alliances, 
            and compete for dominance in the digital metaverse.
          </p>
          <p>
            From smuggling operations to casino ownership, from family alliances to 
            territorial expansion - every decision matters in your journey to become 
            the most powerful mobster in the game.
          </p>
          <div className="bg-gray-900 p-6 rounded-lg">
            <h2 className="mb-4 font-bold text-2xl">Game Features</h2>
            <ul className="space-y-2">
              <li>• Strategic gameplay across multiple continents</li>
              <li>• Real cryptocurrency rewards</li>
              <li>• Alliance system and family protection</li>
              <li>• Monthly payouts for top players</li>
              <li>• Immersive metaverse experience</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
