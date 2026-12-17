import { CHAIN_LOGOS_URL } from "../configs/Link";
import { ROBINHOOD_CHAIN_LOGO } from "./Blockchain";

// Shared navigation data for Header + Footer.

export const SECTION_LINKS = [
  { id: "how-it-works", label: "How it works" },
  { id: "features", label: "Features" },
  { id: "world", label: "World" },
  { id: "ranks", label: "Ranks" },
  { id: "vault", label: "Vault" },
  { id: "faq", label: "FAQ" },
] as const;

export type ChainLink = {
  id: string;
  name: string;
  logo: string;
  href?: string; // undefined = not live yet
};

export const CHAIN_LINKS: ChainLink[] = [
  { id: "bnb", name: "BNB Chain", logo: `${CHAIN_LOGOS_URL}/bnb.png`, href: "https://bnb.playmafia.io" },
  { id: "pls", name: "Pulsechain", logo: `${CHAIN_LOGOS_URL}/pls.png`, href: "https://pls.playmafia.io" },
  { id: "robinhood", name: "Robinhood Chain", logo: ROBINHOOD_CHAIN_LOGO },
  { id: "monad", name: "Monad", logo: `${CHAIN_LOGOS_URL}/monad.png` },
];

export const EXTERNAL = {
  docs: "https://docs.playmafia.io",
  dune: "https://dune.com/playmafia_team/playmafia",
  telegram: "https://t.me/playmafiaio",
  x: "https://x.com/Playmafia_io",
} as const;

/** Modal routes rendered by Layout on top of the home page. */
export const MODAL_ROUTES = {
  support: "/game-support",
  updates: "/updates",
  roadmap: "/roadmap",
  pressKit: "/press-kit",
  terms: "/terms-of-service",
} as const;
