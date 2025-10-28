// Images for Twitter Card and Open Graph meta tags

// Main link images (for home page)
export const MAIN_IMAGES = [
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
export const SIGNUP_IMAGES = [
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

/**
 * Get a random image from the specified image set
 * @param imageSet - 'main' for home page, 'signup' for get-started page
 * @returns A random image URL from the set
 */
export function getRandomMetaImage(imageSet: 'main' | 'signup'): string {
  const images = imageSet === 'main' ? MAIN_IMAGES : SIGNUP_IMAGES
  const randomIndex = Math.floor(Math.random() * images.length)
  return images[randomIndex]
}

