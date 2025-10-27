import { Button } from '@headlessui/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import AnimatedText from '../components/AnimatedText'
import Header from '../components/Header'
import PressLogos from '../components/PressLogos'
import VideoPopup from '../components/modals/VideoPopup'
import NewPlayer from '../components/modals/NewPlayer'
import { BUTTON_GRADIENTS, SLIDES_DATA } from '../consts/Slides'
import { useMetaTags } from '../hooks/useMetaTags'
import { useRotatingImage } from '../hooks/useRotatingImage'

// Configuration constants
const CAROUSEL_CONFIG = {
  AUTO_ROTATE_INTERVAL: 7000, // 7 seconds
  TRANSITION_DURATION: 1000   // 1 second fade
} as const

export default function HomePage() {
  // Get rotating image for social media previews
  const socialImage = useRotatingImage('main')

  // Set default meta tags for home page
  useMetaTags({
    title: 'PlayMafia.io',
    description: 'Voted best blockchain Game innovation of 2025.',
    url: 'https://playmafia.io',
    image: socialImage
  });
  const [currentDotIndex, setCurrentDotIndex] = useState(0) // Track which dot (0-5)
  const [randomSlideMapping, setRandomSlideMapping] = useState<number[]>([]) // Maps dots to random slides
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({})
  const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false)
  const [isNewPlayerOpen, setIsNewPlayerOpen] = useState(false)

  // Use the extracted slides data
  const slides = useMemo(() => SLIDES_DATA, [])
  const totalSlides = slides.length
  const totalDots = 6 // Always show 6 dots

  // Get current slide based on dot index and random mapping
  const currentSlideIndex = randomSlideMapping[currentDotIndex] || 0
  const [animationTrigger, setAnimationTrigger] = useState(0)

  // Reset animations when slide changes
  useEffect(() => {
    setAnimationTrigger(prev => prev + 1)
  }, [currentSlideIndex, slides])

  // Get button gradient classes based on color
  const getButtonGradient = (color: keyof typeof BUTTON_GRADIENTS) => {
    return BUTTON_GRADIENTS[color] || BUTTON_GRADIENTS.red
  }

  // Video popup handlers
  const openVideoPopup = useCallback(() => {
    setIsVideoPopupOpen(true)
  }, [])

  const closeVideoPopup = useCallback(() => {
    setIsVideoPopupOpen(false)
  }, [])

  // New player modal handlers
  const openNewPlayerModal = useCallback(() => {
    setIsNewPlayerOpen(true)
  }, [])

  const closeNewPlayerModal = useCallback(() => {
    setIsNewPlayerOpen(false)
  }, [])


  // Generate new random slide mapping for the 6 dots
  const generateRandomMapping = useCallback(() => {
    const shuffled = [...Array(totalSlides).keys()].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, totalDots)
  }, [totalSlides, totalDots])

  // Initialize random mapping on component mount
  useEffect(() => {
    setRandomSlideMapping(generateRandomMapping())
  }, [generateRandomMapping])

  // Move to next dot (with wrapping)
  const moveToNextDot = useCallback(() => {
    setCurrentDotIndex(prev => {
      const nextIndex = (prev + 1) % totalDots
      // If we're wrapping back to start, generate new random mapping
      if (nextIndex === 0) {
        setRandomSlideMapping(generateRandomMapping())
      }
      return nextIndex
    })
  }, [totalDots, generateRandomMapping])

  // Auto-rotate carousel to next dot every 5 seconds (pause when video popup is open)
  useEffect(() => {
    if (isVideoPopupOpen) return // Don't start interval when popup is open

    const interval = setInterval(() => {
      moveToNextDot()
    }, CAROUSEL_CONFIG.AUTO_ROTATE_INTERVAL)

    return () => clearInterval(interval)
  }, [moveToNextDot, isVideoPopupOpen])

  // Preload images for smooth transitions with better error handling
  useEffect(() => {
    const loadImage = (slide: (typeof SLIDES_DATA)[number], index: number) => {
      const img = new Image()

      img.onload = () => {
        setImageLoaded(prev => ({ ...prev, [index]: true }))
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
    <>
      <Header onWatchVideoClick={openVideoPopup} />
      <div className="relative h-[70vh] sm:h-[85vh] md:h-[85vh] overflow-hidden">
        {/* Background Image Carousel */}
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlideIndex ? 'opacity-100' : 'opacity-0'}`}
            >
              {/* Actual game background images from CDN */}
              <div
                className="absolute inset-0 bg-cover bg-no-repeat bg-center"
                style={{
                  backgroundImage: `url(${slide.image})`,
                }}
              >
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0"
                  style={{
                    background: "linear-gradient(126deg,rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.85) 30%, rgba(0, 0, 0, 0.4) 50%, rgba(255, 255, 255, 0) 70%, rgba(255, 255, 255, 0) 100%)"
                  }}
                ></div>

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
          <div className="mx-auto px-4 sm:px-6 md:px-8 w-full max-w-[1440px]">
            <div className="max-w-md sm:max-w-lg md:max-w-xl">
              <AnimatedText
                key={`title-${currentSlideIndex}-${animationTrigger}`}
                text={slides[currentSlideIndex]?.title || ''}
                tag="h1"
                className="mb-4 sm:mb-5 md:mb-6 font-bold text-3xl sm:text-4xl md:text-5xl leading-tight"
                splitType="chars"
                delay={50}
                duration={0.8}
                from={{ opacity: 0, y: 50, rotationX: 90 }}
                to={{ opacity: 1, y: 0, rotationX: 0 }}
                ease="power3.out"
                trigger={animationTrigger}
                onAnimationComplete={() => {/* Title animation complete */ }}
              />
              <AnimatedText
                key={`subtitle-${currentSlideIndex}-${animationTrigger}`}
                text={slides[currentSlideIndex]?.subtitle || ''}
                tag="p"
                className="mb-6 sm:mb-7 md:mb-8 text-gray-300 text-lg sm:text-xl leading-relaxed"
                splitType="words"
                delay={30}
                animationDelay={1200} // Wait 1.2s for title to mostly complete
                duration={0.6}
                from={{ opacity: 0, y: 30 }}
                to={{ opacity: 1, y: 0 }}
                ease="power2.out"
                trigger={animationTrigger}
              />
              <Button 
                onClick={openNewPlayerModal}
                className={`${getButtonGradient(slides[currentSlideIndex]?.buttonColor || 'red')} shadow-2xl px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-lg font-bold text-sm sm:text-base md:text-lg transition-all duration-200 transform cursor-pointer hover:scale-105 active:scale-95`}
              >
                {slides[currentSlideIndex]?.buttonText}
              </Button>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Dots - Show 6 dots */}
        <div className="sm:right-6 md:right-8 bottom-4 sm:bottom-6 md:bottom-8 left-1/2 sm:left-auto z-20 absolute flex items-center bg-black/50 px-3 sm:px-4 py-1 rounded-3xl sm:transform-none -translate-x-1/2 transform">
          <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3">
            {Array.from({ length: totalDots }, (_, index) => (
              <Button
                key={index}
                onClick={() => setCurrentDotIndex(index)}
                className={`w-3 sm:w-3.5 h-3 sm:h-3.5 rounded-full transition-all duration-200 ${index === currentDotIndex
                  ? 'bg-white border-[1.5px] border-white'
                  : 'bg-transparent border-[1.5px] border-white'
                  }`}
              />
            ))}
          </div>

          {/* Next Button */}
          <div className="flex justify-center ml-1 sm:ml-0">
            <Button
              onClick={moveToNextDot}
              className="flex justify-center items-center rounded-full w-7 sm:w-8 h-7 sm:h-8 transition-all duration-200"
              title="Next Slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 sm:w-6 h-5 sm:h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </Button>
          </div>
        </div>

        <div className="right-0 bottom-0 left-0 absolute bg-gradient-to-t from-black to-transparent h-32 sm:h-36 md:h-40"></div>
      </div>

      <PressLogos />

      <VideoPopup
        isOpen={isVideoPopupOpen}
        onClose={closeVideoPopup}
        video={{
          provider: 'youtube',
          videoId: 'oEb8WyTnUa8',
          autoplay: true,
          controls: true
        }}
        size="lg"
        title="Mafia Game Trailer"
      />

      <NewPlayer
        isOpen={isNewPlayerOpen}
        onClose={closeNewPlayerModal}
      />
    </>
  )
}
