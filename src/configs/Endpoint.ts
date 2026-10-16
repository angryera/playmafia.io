export const MAFIA_SITE_URLS: Record<string, string> = {
  bnb: "https://bnb.playmafia.io",
  pulsechain: "https://pls.playmafia.io",
};

export const PROFILE_CREATION_URLS: Record<string, string> = {
  bnb: `${MAFIA_SITE_URLS.bnb}/create-profile`,
  pulsechain: `${MAFIA_SITE_URLS.pulsechain}/create-profile`,
};

// Backend URLs for different chains
export const BACKEND_URLS: Record<string, string> = {
  bnb: "https://backendbnb.playmafia.io",
  pulsechain: "https://backendpls.playmafia.io",
};

// Get the backend URL for a specific chain
export const getBackendUrl = (chainId?: string): string => {
  if (!chainId) {
    return BACKEND_URLS.bnb;
  }
  return BACKEND_URLS[chainId] || BACKEND_URLS.bnb;
};
