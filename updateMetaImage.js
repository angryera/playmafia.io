#!/usr/bin/env node

/**
 * This script updates the meta image in index.html with a rotating banner
 * Run this script every 5 minutes via cron job or task scheduler
 * 
 * Usage: node updateMetaImage.js [imageSet]
 * 
 * imageSet options:
 *   - main (default): Home page banner images
 *   - signup: Signup page banner images
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Main link images (for home page) - same as src/consts/MetaImages.ts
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
];

// Signup link images (for get-started page) - same as src/consts/MetaImages.ts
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
];

/**
 * NOTE: For a SPA (Single Page Application), social media crawlers will only see 
 * the initial HTML file (dist/index.html). The script below updates the static HTML 
 * with a random image, but the actual rotating happens in the React app via useMetaTags hook.
 * 
 * Consider this script as a "seed" value that ensures crawlers see at least one 
 * relevant image when they crawl your site.
 */

function getRandomImage(imageSet = 'main') {
  const images = imageSet === 'main' ? MAIN_IMAGES : SIGNUP_IMAGES;
  const randomIndex = Math.floor(Math.random() * images.length);
  return images[randomIndex];
}

function updateIndexHtml(imageUrl) {
  const indexPath = path.join(__dirname, 'dist', 'index.html');
  
  try {
    // Check if dist/index.html exists
    if (!fs.existsSync(indexPath)) {
      console.error('✗ Error: dist/index.html does not exist. Please build the project first with "npm run build"');
      process.exit(1);
    }
    
    let content = fs.readFileSync(indexPath, 'utf8');
    
    // Update Open Graph image
    content = content.replace(
      /<meta property="og:image" content="[^"]*" \/>/,
      `<meta property="og:image" content="${imageUrl}" />`
    );
    
    // Update Twitter Card image
    content = content.replace(
      /<meta name="twitter:image" content="[^"]*" \/>/,
      `<meta name="twitter:image" content="${imageUrl}" />`
    );
    
    fs.writeFileSync(indexPath, content, 'utf8');
    console.log(`✓ Updated meta images in dist/index.html to: ${imageUrl}`);
  } catch (error) {
    console.error('✗ Error updating dist/index.html:', error.message);
    process.exit(1);
  }
}

// Get command line argument
const imageSet = process.argv[2] || 'main';

// Validate imageSet
if (!['main', 'signup'].includes(imageSet)) {
  console.error('✗ Invalid imageSet. Use "main" or "signup"');
  process.exit(1);
}

// Get random image
const randomImage = getRandomImage(imageSet);

// Update HTML
updateIndexHtml(randomImage);

console.log(`✓ Meta image rotation completed for ${imageSet} page`);
console.log('');
console.log('NOTE: This updates the static HTML for crawlers.');
console.log('The React app will use rotating images dynamically via useMetaTags hook.');

