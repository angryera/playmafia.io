// Backend URLs for different chains
export const BACKEND_URLS: Record<string, string> = {
  bnb: 'https://backend.bnbmafia.io',
  pulsechain: 'https://backend.pulsemafia.io',
  // Fallback to localhost for development
  default: import.meta.env.VITE_SERVER_URL || 'http://localhost:3000/api',
};

// Get the backend URL for a specific chain
export const getBackendUrl = (chainId?: string): string => {
  if (!chainId) {
    return BACKEND_URLS.default;
  }
  return BACKEND_URLS[chainId] || BACKEND_URLS.default;
};
