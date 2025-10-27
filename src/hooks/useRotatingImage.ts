import { useEffect, useState } from 'react'

// Main link images (for home page)
const MAIN_IMAGES = [
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/casino-owner.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/crimes.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/destroy.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/family.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/godfather.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/map.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/rob-kill.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/smuggler.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/travel.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/main-link/vault.png'
]

// Signup link images (for get-started page)
const SIGNUP_IMAGES = [
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter1.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter2.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter3.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter4.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter5.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter6.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter7.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter8.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter9.png',
  'https://mafia.sfo3.cdn.digitaloceanspaces.com/x-banners/signup-link/sign-up-card-twitter10.png'
]

const ROTATION_INTERVAL = 5 * 60 * 1000 // 5 minutes in milliseconds

export type ImageSet = 'main' | 'signup'

/**
 * Hook to get a rotating image for social media previews
 * Images rotate every 5 minutes
 */
export function useRotatingImage(imageSet: ImageSet = 'main'): string {
  const [currentImage, setCurrentImage] = useState(() => {
    const images = imageSet === 'main' ? MAIN_IMAGES : SIGNUP_IMAGES
    // Get a random image to start with
    const randomIndex = Math.floor(Math.random() * images.length)
    return images[randomIndex]
  })

  useEffect(() => {
    const images = imageSet === 'main' ? MAIN_IMAGES : SIGNUP_IMAGES
    let currentIndex = images.indexOf(currentImage)

    const rotateImage = () => {
      // Move to next image, or wrap around to first
      currentIndex = (currentIndex + 1) % images.length
      setCurrentImage(images[currentIndex])
    }

    // Set up interval to rotate every 5 minutes
    const interval = setInterval(rotateImage, ROTATION_INTERVAL)

    return () => clearInterval(interval)
  }, [currentImage, imageSet])

  return currentImage
}

