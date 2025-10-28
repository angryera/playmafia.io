#!/usr/bin/env node

/**
 * Custom pre-rendering script for Vite build
 * Generates static HTML files for each route with correct metadata
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, '../dist');
const distIndexHtml = path.join(distDir, 'index.html');

// Routes to pre-render
const routes = [
  '/',
  '/get-started',
  '/terms-of-service',
  '/game-support',
  '/updates',
  '/roadmap',
  '/press-kit'
];

async function preRenderRoute(browser, route) {
  console.log(`Pre-rendering ${route}...`);
  
  const page = await browser.newPage();
  
  try {
    // Load the base HTML
    const html = fs.readFileSync(distIndexHtml, 'utf8');
    
    // Load it in Puppeteer
    await page.setContent(html, { waitUntil: 'networkidle0' });
    
    // Wait for React to hydrate
    await page.waitForTimeout(2000);
    
    // Navigate to the route if not home
    if (route !== '/') {
      // Inject React Router navigation
      await page.evaluate((url) => {
        // Simulate navigation
        window.location.hash = url;
        // Or if using React Router's history
        if (window.history) {
          window.history.pushState({}, '', url);
        }
      }, route);
      
      // Wait for the route to load
      await page.waitForTimeout(1000);
    }
    
    // Get the rendered HTML
    const renderedHtml = await page.content();
    
    // Save to file
    const filename = route === '/' ? 'index.html' : `${route.slice(1)}/index.html`;
    const filepath = path.join(distDir, filename);
    
    // Ensure directory exists
    const dir = path.dirname(filepath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(filepath, renderedHtml);
    console.log(`✓ Created ${filename}`);
    
  } catch (error) {
    console.error(`✗ Error pre-rendering ${route}:`, error.message);
  } finally {
    await page.close();
  }
}

async function preRender() {
  console.log('Starting pre-rendering...');
  
  // Check if dist/index.html exists
  if (!fs.existsSync(distIndexHtml)) {
    console.error('✗ Error: dist/index.html not found. Please run "npm run build" first.');
    process.exit(1);
  }
  
  // Launch browser
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    // Pre-render each route
    for (const route of routes) {
      await preRenderRoute(browser, route);
    }
    
    console.log('\n✓ Pre-rendering complete!');
  } finally {
    await browser.close();
  }
}

// Run the pre-render
preRender().catch((error) => {
  console.error('✗ Pre-rendering failed:', error);
  process.exit(1);
});

