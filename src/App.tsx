import { useState, useEffect, useMemo } from 'react'
import { ChevronRightIcon } from '@heroicons/react/24/outline'

// Configuration constants
const CAROUSEL_CONFIG = {
  AUTO_ROTATE_INTERVAL: 7000, // 7 seconds
  TRANSITION_DURATION: 1000   // 1 second fade
} as const

// CDN base URL
const CDN_BASE_URL = 'https://play-mafia.sfo3.cdn.digitaloceanspaces.com/carousel' as const

// Button gradient color mappings
const BUTTON_GRADIENTS = {
  red: 'bg-gradient-to-r from-red-600 hover:from-red-700 to-red-700 hover:to-red-800',
  orange: 'bg-gradient-to-r from-orange-600 hover:from-orange-700 to-yellow-600 hover:to-yellow-700',
  blue: 'bg-gradient-to-r from-blue-600 hover:from-blue-700 to-blue-700 hover:to-blue-800',
  green: 'bg-gradient-to-r from-green-600 hover:from-green-700 to-green-700 hover:to-green-800',
  purple: 'bg-gradient-to-r from-purple-600 hover:from-purple-700 to-purple-700 hover:to-purple-800',
  gray: 'bg-gradient-to-r from-gray-600 hover:from-gray-700 to-gray-700 hover:to-gray-800'
} as const

// Carousel slides data
const SLIDES_DATA = [
  {
    id: 1,
    title: "Become the master of smuggling",
    subtitle: "Dominate the smuggling routes. Make trade deals across continents & withdraw your profits!",
    buttonText: "Trade & Earn now!",
    buttonColor: "red" as keyof typeof BUTTON_GRADIENTS,
    image: `${CDN_BASE_URL}/narc.png`
  },
  // {
  //   id: 2,
  //   title: "Become a casino owner",
  //   subtitle: "Own Roulettes, Slotmachines or Jackpot wheels. Grow into a Casino mogul and take home all the profits",
  //   buttonText: "Spin the wheel!",
  //   buttonColor: "orange" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/roulette.jpg`
  // },
  // {
  //   id: 3,
  //   title: "Join a crime family & control the underworld",
  //   subtitle: "Find a family that wants to protect you. What can you bring to the table? Why should they make you a made man!",
  //   buttonText: "Find your family",
  //   buttonColor: "blue" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/family.jpg`
  // },
  // {
  //   id: 4,
  //   title: "Travel the world, Where will you reign?",
  //   subtitle: "More than 11 destinations across 3 continents! Take your part of the metaverse",
  //   buttonText: "Travel the metaverse",
  //   buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/travel1.jpg`
  // },
  // {
  //   id: 5,
  //   title: "Travel across 3 continents",
  //   subtitle: "More than 11 destinations across 3 continents! Take your part of the metaverse",
  //   buttonText: "Explore now!",
  //   buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/travel2.jpg`
  // },
  // {
  //   id: 6,
  //   title: "Settle in & Build your Metaverse empire",
  //   subtitle: "Develop your buildings and businesses to become a powerhouse in the underworld",
  //   buttonText: "Build now!",
  //   buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/house.png`
  // },
  // {
  //   id: 7,
  //   title: "Keep your friends close & your enemies closer",
  //   subtitle: "Make sure to have a family to protect you, otherwise you might be inviting to the next funeral",
  //   buttonText: "Find your home",
  //   buttonColor: "purple" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/funeral.png`
  // },
  // {
  //   id: 8,
  //   title: "Plan, execute & Kill - Strategy is everything",
  //   subtitle: "Move through the game with caution. You might make enemies at every turn. Be ruthless, be a mobster!",
  //   buttonText: "Start killing now!",
  //   buttonColor: "red" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/planning.jpg`
  // },
  // {
  //   id: 9,
  //   title: "Weekly payouts to top ranked players",
  //   subtitle: "Only the top ranked players receives a weekly payout from the vault! Don't miss out",
  //   buttonText: "$X in the vaults",
  //   buttonColor: "blue" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/vault.jpg`
  // },
  // {
  //   id: 10,
  //   title: "Rob other players & Withdraw crypto",
  //   subtitle: "Rob the protocol or rob other players. If you are successful you can run away with your rewards!",
  //   buttonText: "Take your chance!",
  //   buttonColor: "red" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/rob.jpg`
  // },
  // {
  //   id: 11,
  //   title: "Watch out! or you will end up in jail",
  //   subtitle: "Watch out, the police might catch you, and you will end up serving your time in jail",
  //   buttonText: "Avoid getting caught!",
  //   buttonColor: "red" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/jail.png`
  // },
  // {
  //   id: 12,
  //   title: "Team up with your friends. Win together!",
  //   subtitle: "Having friends is important. Don't wander into the world of mobsters alone!",
  //   buttonText: "Team up now!",
  //   buttonColor: "gray" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/friends.jpg`
  // },
  // {
  //   id: 13,
  //   title: "Take your enemies assets! Cash out in crypto",
  //   subtitle: "Steal your enemies assets and run away with all the money! Real mobsters don't get caught",
  //   buttonText: "Become a mobster!",
  //   buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/steal.jpg`
  // },
  // {
  //   id: 14,
  //   title: "Start your journey! A family awaits you.",
  //   subtitle: "Go on journey of a lifetime. Meet new friends, raid your enemies together and build your reputation!",
  //   buttonText: "Get started now!",
  //   buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/journey.png`
  // },
  // {
  //   id: 15,
  //   title: "Join 5,000+ players - Daily missions to complete",
  //   subtitle: "Everyone has a humble beginning. Build your way up and claim what is yours!",
  //   buttonText: "Start earning now!",
  //   buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/beginning.jpg`
  // },
  // {
  //   id: 16,
  //   title: "Build up your arsenal - Guns, armor and transport!",
  //   subtitle: "Having weapons, armor and transports can make the difference going into a battle! Start equipping now!",
  //   buttonText: "Setup your equipment",
  //   buttonColor: "orange" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/arsenal.jpg`
  // },
  // {
  //   id: 17,
  //   title: "$500,000+ in the vault - Earn your part!",
  //   subtitle: "Being a successful mobster comes with money & glory",
  //   buttonText: "Earn now!",
  //   buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/vault2.jpg`
  // },
  // {
  //   id: 18,
  //   title: "Protect your family, at all cost!",
  //   subtitle: "Your family is the most valuable. Fight alongside your fellow mobsters and protect what is yours!",
  //   buttonText: "Start your journey",
  //   buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/fire.png`
  // },
  // {
  //   id: 19,
  //   title: "Make partnerships & strike new deals!",
  //   subtitle: "Communication is key! Make deals, partnerships and more to sustain your dominant position",
  //   buttonText: "Become a mobster",
  //   buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
  //   image: `${CDN_BASE_URL}/deals.jpg`
  // }
] as const

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({})

  // Use the extracted slides data
  const slides = useMemo(() => SLIDES_DATA, [])
  const totalSlides = slides.length

  // Get button gradient classes based on color
  const getButtonGradient = (color: keyof typeof BUTTON_GRADIENTS) => {
    return BUTTON_GRADIENTS[color] || BUTTON_GRADIENTS.red
  }

  // Auto-rotate carousel every 7 seconds (slower for 19 slides)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides)
    }, CAROUSEL_CONFIG.AUTO_ROTATE_INTERVAL)

    return () => clearInterval(interval)
  }, [totalSlides])

  // Preload images for smooth transitions with better error handling
  useEffect(() => {
    const loadImage = (slide: (typeof SLIDES_DATA)[number], index: number) => {
      const img = new Image()

      img.onload = () => {
        setImageLoaded(prev => ({ ...prev, [index]: true }))
        console.log(`Image loaded successfully: ${slide.image}`)
      }

      img.onerror = (error) => {
        console.error(`Failed to load image: ${slide.image}`, error)
        setImageLoaded(prev => ({ ...prev, [index]: false }))
      }

      img.src = slide.image
    }

    slides.forEach((slide, index) => {
      loadImage(slide, index)
    })
  }, [slides])

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Header */}
      <header className="top-0 right-0 left-0 z-10 fixed px-4 md:px-8 py-4">
        <nav className="flex justify-between items-center mx-auto max-w-7xl">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src={`/assets/imgs/logo.png`} alt="Logo" className="w-15 h-15" />
            <span className="font-bold text-2xl tracking-wider">MAFIA</span>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
              <span>📚</span>
              <span>Documentation</span>
            </a>
            <a href="#" className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
              <span>⛓️</span>
              <span>Blockchains</span>
              <ChevronRightIcon className="w-4 h-4 rotate-90" />
            </a>
            <a href="#" className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
              <span>📊</span>
              <span>Analytics</span>
              <ChevronRightIcon className="w-4 h-4 rotate-90" />
            </a>
            <a href="#" className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
              <span>👥</span>
              <span>Social</span>
              <ChevronRightIcon className="w-4 h-4 rotate-90" />
            </a>
            <a href="#" className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
              <span>🤝</span>
              <span>Partners</span>
              <ChevronRightIcon className="w-4 h-4 rotate-90" />
            </a>
          </div>

          {/* Launch App Button */}
          <button className="bg-gradient-to-r from-purple-600 hover:from-purple-700 to-pink-600 hover:to-pink-700 px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-all duration-200 transform">
            Launch App
          </button>
        </nav>
      </header>

      {/* Hero Section with Carousel */}
      <main className="relative">
        <div className="relative h-screen overflow-hidden">
          {/* Background Image Carousel */}
          <div className="absolute inset-0">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
              >
                {/* Actual game background images from CDN */}
                <div
                  className="absolute inset-0 bg-cover bg-no-repeat bg-center"
                  style={{
                    backgroundImage: `url(${slide.image})`,
                  }}
                >
                  {/* Dark overlay for text readability */}
                  <div className="absolute inset-0 bg-black/50"></div>

                  {/* Fallback pattern if image doesn't load */}
                  {imageLoaded[index] === false && (
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black opacity-80"></div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Content Overlay */}
          <div className="z-10 relative flex items-center h-full">
            <div className="mx-auto px-4 md:px-8 w-full max-w-7xl">
              <div className="max-w-2xl">
                <h1 className="mb-6 font-bold text-5xl md:text-7xl leading-tight">
                  {slides[currentSlide].title}
                </h1>
                <p className="mb-8 text-gray-300 text-xl md:text-2xl leading-relaxed">
                  {slides[currentSlide].subtitle}
                </p>
                <button className={`${getButtonGradient(slides[currentSlide].buttonColor)} shadow-2xl px-8 py-4 rounded-lg font-bold text-lg hover:scale-105 transition-all duration-200 transform`}>
                  {slides[currentSlide].buttonText}
                </button>
              </div>
            </div>
          </div>

          {/* Carousel Navigation Dots */}
          <div className="right-8 bottom-8 z-20 absolute">
            <div className="flex space-x-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentSlide
                    ? 'bg-white scale-125'
                    : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                    }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % totalSlides)}
              className="flex justify-center items-center bg-black bg-opacity-30 hover:bg-opacity-50 ml-4 rounded-full w-10 h-10 transition-all duration-200"
            >
              <ChevronRightIcon className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
