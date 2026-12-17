import { CDN_BASE_URL } from "../configs/Link";

// Facts below are sourced from the official docs (docs.playmafia.io).
// Keep them in sync when game parameters change.

const IMG = `${CDN_BASE_URL}/carousel` as const;

export const GAME_IMAGES = {
  smuggle: `${IMG}/narc.png`,
  casino: `${IMG}/roulette.jpg`,
  family: `${IMG}/family.jpg`,
  travel: `${IMG}/travel1.jpg`,
  travel2: `${IMG}/travel2.jpg`,
  build: `${IMG}/house.png`,
  funeral: `${IMG}/funeral.png`,
  planning: `${IMG}/planning.jpg`,
  vault: `${IMG}/vault.jpg`,
  rob: `${IMG}/rob.jpg`,
  jail: `${IMG}/jail.png`,
  friends: `${IMG}/friends.jpg`,
  steal: `${IMG}/steal.jpg`,
  journey: `${IMG}/journey.png`,
  beginning: `${IMG}/beginning.jpg`,
  arsenal: `${IMG}/arsenal.jpg`,
  vault2: `${IMG}/vault2.jpg`,
  fire: `${IMG}/fire.png`,
  deals: `${IMG}/deals.jpg`,
} as const;

export type HowStep = {
  kicker: string;
  title: string;
  body: string;
  bullets: string[];
  image: string;
};

export const HOW_IT_WORKS: HowStep[] = [
  {
    kicker: "Day one",
    title: "Start as a Nobody",
    body: "Connect a wallet, pick your chain and create your mobster. Every new account starts at the bottom of the ladder.",
    bullets: ["7 days of automatic protection", "Live on BNB Chain & Pulsechain", "No experience needed"],
    image: GAME_IMAGES.journey,
  },
  {
    kicker: "The hustle",
    title: "Commit crimes, earn cash & XP",
    body: "Rob a hotdog stand, bribe the local police, steal cars from a stadium. Every success pays in-game cash and rank XP. Every failure risks jail.",
    bullets: ["Basic crimes every 15 min", "Car theft every 45 min", "Keep stolen cars or sell them"],
    image: GAME_IMAGES.rob,
  },
  {
    kicker: "The climb",
    title: "Rank up through 30 ranks",
    body: "From Pickpocket to Godfather. Each rank unlocks new ways to earn: heists, booze smuggling, organized crime and narcotics runs.",
    bullets: ["Pickpocket unlocks Heists", "Cloak unlocks Booze smuggling", "Thief unlocks Organized crime"],
    image: GAME_IMAGES.planning,
  },
  {
    kicker: "The world",
    title: "Travel & smuggle across 11 cities",
    body: "Buy low in Medellín, sell high in Chicago. Prices move every 10 minutes across three regions. Location decides who you can hit and who can hit you.",
    bullets: ["Train, car, motorcycle or aircraft", "7 booze & 7 narcotics types", "Aircraft needed between regions"],
    image: GAME_IMAGES.travel,
  },
  {
    kicker: "The family",
    title: "Join a family. Or build one.",
    body: "Families protect their own, share a bank and compete on the leaderboard. Rise from member to Capo, Consigliere, or take the seat of the Don.",
    bullets: ["Kill your Don and you become Don", "Capos get weekly bullet bonuses", "Family staking cuts activation costs"],
    image: GAME_IMAGES.family,
  },
  {
    kicker: "The hit",
    title: "Activate your rank. Then strike.",
    body: "Stake $MAFIA to activate your rank, hire detectives to find a target, travel to their city and load your bullets. Win, and their assets are yours.",
    bullets: ["Target must be within ±2 ranks", "Same city, not hiding in a safehouse", "Dead wallets stay dead without Rebirth"],
    image: GAME_IMAGES.steal,
  },
  {
    kicker: "The payout",
    title: "Get paid from the Vault",
    body: "100% of $MAFIA trading tax flows into the Vault. The top ranked families get paid out every month, split between their Don, Consigliere and Capodecina.",
    bullets: ["4% buy / 16% sell tax → Vault", "Top families paid monthly", "Paid out in BNB / PLS"],
    image: GAME_IMAGES.vault2,
  },
];

export type Crime = {
  id: string;
  name: string;
  chance: number; // 0..1
  reward: number;
  xp: number;
};

// Success chances & example rewards from the Crimes page (low-rank baseline).
export const DEMO_CRIMES: Crime[] = [
  { id: "kindergarten", name: "Rob a kindergarten", chance: 0.5, reward: 27, xp: 5 },
  { id: "hotdog", name: "Rob a hotdog stand", chance: 0.35, reward: 131, xp: 10 },
  { id: "dealer", name: "Rob a drug dealer", chance: 0.2, reward: 281, xp: 18 },
  { id: "police", name: "Bribe the local police", chance: 0.15, reward: 527, xp: 28 },
];

export const RANKS = [
  "Nobody", "Apprentice", "Pickpocket", "Cloak", "Thief", "Locksmith", "Runner",
  "Associate", "Dealer", "Fixer", "Collector", "Enforcer", "Prospect", "Lieutenant",
  "Soldier", "Mobster", "Swindler", "Whisperer", "Architect", "Hitman", "Assassin",
  "Commander", "Executioner", "Widowmaker", "Bone collector", "Tactician", "Chief",
  "Warlord", "Capo bastone", "Godfather",
] as const;

// Notable unlocks keyed by rank name.
export const RANK_UNLOCKS: Record<string, string> = {
  Nobody: "Start here",
  Pickpocket: "Heists",
  Cloak: "Booze smuggling",
  Thief: "Organized crime",
  Runner: "Narcotics smuggling",
  Lieutenant: "Senior ranks",
  Soldier: "Don of a family",
  Godfather: "The top",
};

export const REGIONS = [
  {
    name: "North America",
    cities: ["Chicago", "Detroit", "New York", "Miami", "Las Vegas"],
    note: "Las Vegas casinos take 10× bigger bets",
  },
  {
    name: "South America",
    cities: ["Medellín", "Bogotá", "Caracas"],
    note: "Where the narcotics trade begins",
  },
  {
    name: "Italy",
    cities: ["Palermo", "Messina", "Napoli"],
    note: "The old country. Old rules.",
  },
] as const;

export const TRANSPORT = [
  { name: "Train", time: "4 h", cost: "$250" },
  { name: "Motorcycle", time: "2 h", cost: "$750" },
  { name: "Armored car", time: "2 h", cost: "$750" },
  { name: "Aircraft", time: "1 h", cost: "$1,750" },
] as const;

export const FAMILY_ROLES = [
  { role: "Don", share: 55, desc: "Runs the family, names the successor." },
  { role: "Consigliere", share: 25, desc: "Manages bank, members & promotions." },
  { role: "Capodecina", share: 20, desc: "Manages bank, members & promotions." },
] as const;

export const FAQS = [
  {
    q: "What is PlayMafia?",
    a: "A play-and-earn strategy game on the blockchain. You start as a Nobody, commit crimes, smuggle goods, join a family and fight other players. The highest ranked families compete for payouts from the protocol Vault.",
  },
  {
    q: "Which chains can I play on?",
    a: "PlayMafia is live on BNB Chain and Pulsechain. Robinhood Chain and Monad are coming soon. Each chain is its own game world.",
  },
  {
    q: "Do I need to pay to start?",
    a: "No. You can create a profile, commit crimes, earn cash and rank up without staking. Rank activation (staking $MAFIA) is only needed to shoot and kill other players.",
  },
  {
    q: "Can I lose my account?",
    a: "Yes, that's the game. If another player kills you, your wallet is out and its assets go to the attacker, unless you use Rebirth. New players get 7 days of protection, and safehouses and the hospital keep you out of reach.",
  },
  {
    q: "How does the Vault pay out?",
    a: "All $MAFIA buy and sell tax is swapped to BNB / PLS and sent to the Vault. Top ranked families get a monthly share, split between Don (55%), Consigliere (25%) and Capodecina (20%).",
  },
  {
    q: "What happens if I get caught?",
    a: "Failed crimes send you to jail. Wait it out, bribe your way out, or hope another player busts you out.",
  },
] as const;
