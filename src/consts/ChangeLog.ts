export interface UpdateSection {
  title: string;
  items: string[];
}

export interface UpdateEntry {
  version: string;
  date: string;
  latest?: boolean;
  sections: UpdateSection[];
}

export const CHANGE_LOG: UpdateEntry[] = [
  {
    version: "0.902",
    date: "16/12/2026",
    latest: true,
    sections: [
      {
        title: "Vault & Family Bank",
        items: [
          "The Vault and the site header now show your activated worth, and Family Vault payout estimates are based on it.",
          "Redesigned the Family Bank popup with a cleaner layout for each bank panel, including native withdrawals.",
          "The family link is back on player profile cards.",
        ],
      },
      {
        title: "Gameplay improvements",
        items: [
          "Manual actions (crimes, car nicking, jail and smuggling) now include a small rank gas payment, quoted live from the chain; any amount above the quote is refunded.",
        ],
      },
    ],
  },
  {
    version: "0.901",
    date: "04/12/2026",
    sections: [
      {
        title: "Bookmaker",
        items: [
          "Added city Bookmaker markets with open events, bet slips, outcomes, and wallet bet history.",
          "Bookmaker owners can manage events, branding, betting limits, liquidity, and settlement from an owner dashboard.",
        ],
      },
      {
        title: "Family Bank",
        items: [
          "Added MAFIA deposits and withdrawals to the Family Bank, with separate panels for each bank action and clearer history.",
          "Family cards are fully clickable, and admin badges display more consistently on profiles.",
        ],
      },
      {
        title: "Gameplay improvements",
        items: [
          "Added Premium Detectives to kill initiation, with payment token selection and a quote before confirming.",
          "Added a premium option to unstake all rank deposits at once, with a fee preview.",
          "Added a dedicated Founders Table Share transfer page and clearer asset recovery for dead profiles.",
          "The MAFIA buy page now shows current token tax rates.",
        ],
      },
    ],
  },
  {
    version: "0.900",
    date: "25/11/2026",
    sections: [
      {
        title: "Hitlist & combat",
        items: [
          "Added a contract-backed Hitlist with bounty requests, listing status and expiry, and eligible refund or survivor claims.",
          "Kill results and the Graveyard now include asset drain history.",
        ],
      },
      {
        title: "Family Bank & Vault",
        items: [
          "Added family admin deposits in native currency and clearer bank history.",
          "Native withdrawals now show the payout fee, and native withdrawals and swaps use exact amounts.",
          "Split the landing Vault into native and MAFIA cards with balances, USD values, and a payout schedule link.",
        ],
      },
      {
        title: "Gameplay & interface improvements",
        items: [
          "Rank standings now have URL-based pagination, highlight your position, and link to player and family profiles.",
          "Mystery Boxes now reveal the reward confirmed by the transaction receipt; Perk Box opening and split confirmations were improved.",
          "Improved Exchange, XP Market, and perk layouts, and updated the jail roster to read current prisoner data from the chain.",
          "Added Robinhood Chain as an upcoming option in the chain switcher.",
        ],
      },
    ],
  },
  {
    version: "0.850",
    date: "10/11/2026",
    sections: [
      {
        title: "Kills & combat",
        items: [
          "Added kill initiation with chain-specific opening times and clearer attack restrictions and error messages.",
          "Added cinematic attack results with damage details, claimable on-chain assets, and reminders for pending claims.",
          "Kill and attempted-kill history now loads complete records, with result filters and pagination.",
          "Added a kill leaderboard for confirmed kills, with profile badges for the top five players.",
        ],
      },
      {
        title: "Shop, families & equipment",
        items: [
          "Redesigned the city shop catalog with clearer item categories, live stock and prices, and restock controls and countdowns.",
          "Improved the Family Bank history ledger and simplified the family management panel.",
          "Family Vault payout estimates now follow families' eligible-member worth rankings.",
          "Shortened the equipment re-equip cooldown to 30 minutes.",
        ],
      },
      {
        title: "Accounts & gameplay improvements",
        items: [
          "Added Terms of Service review and acceptance during profile creation and for existing players.",
          "Refreshed activity pages, profile and rebirth screens, game backgrounds, and page-navigation feedback.",
          "Detective search and found statuses now appear in navigation.",
          "Improved race joining and results, capped XP Market percentages, and clarified MAFIA stake power.",
        ],
      },
    ],
  },
  {
    version: "0.849",
    date: "16/10/2026",
    sections: [
      {
        title: "Profile creation & unboxing",
        items: [
          "Existing players can choose a paid profile tier and unbox it. New wallets sign up first, then create a profile and unbox in one flow.",
          "The purchase uses the wallet's token balance and the contract price, followed by a second confirmation to open the box.",
          "Unbox rewards are read from the blockchain, and Roll Again starts another paid unbox.",
        ],
      },
    ],
  },
  {
    version: "0.848",
    date: "02/10/2026",
    sections: [
      {
        title: "Equipment",
        items: [
          "Added an available-items panel that groups equipment by type and includes filters.",
          "Added an interactive city-stats panel.",
        ],
      },
    ],
  },
  {
    version: "0.847",
    date: "21/09/2026",
    sections: [
      {
        title: "Family systems",
        items: [
          "Players can now end Family Share staking even after leaving the family connected to the stake, making locked shares easier to recover.",
          "Improved the Family Bank layout on smaller screens.",
        ],
      },
      {
        title: "Story Mode & rewards",
        items: [
          "Mystery Boxes and Story Mode now hide rewards that are not currently available.",
          "Reward names have been standardized as Perk Boxes throughout the game.",
          "Improved Story Mode reward information, progress timing, and speed-bonus calculations.",
        ],
      },
      {
        title: "XP Market",
        items: [
          "Improved XP Market price accuracy so large and precise values remain correct when listings are created, sorted, and displayed.",
          "Updated market sorting and item details to present prices more consistently.",
        ],
      },
      {
        title: "Founders Table Shares",
        items: [
          "Added Founders Table Shares (FTS), allowing players to discover supported deployments, own shares, and view supply, holders, and activity.",
          "Players can trade shares through timed auctions, place bids, filter listings by status, and cancel or settle eligible auctions.",
          "Listings show bid totals, countdowns, per-share prices, estimated USD values, and applicable fees before confirmation.",
          "Players can subscribe to eligible deployments and check their subscription status.",
          "Added portfolio tracking, holder rankings, daily FTS/USD price history, and validated share transfers between wallets.",
        ],
      },
      {
        title: "Gameplay reliability & interface",
        items: [
          "Jail status now refreshes during crimes, car theft, smuggling, and jail actions so restrictions and available actions stay current.",
          "Transaction failures now provide clearer messages to help players understand what went wrong.",
          "Improved profile city loading to reduce incomplete player information.",
          "Introduced refreshed in-game notifications, clearer validation messages, and more consistent confirmation prompts.",
          "Updated the interface with Philosopher typography, improved scrolling, and broader responsive behavior.",
          "Fixed Helper Bot perk actions so their enabled or disabled state is displayed consistently.",
        ],
      },
    ],
  },

  {
    version: "0.846",
    date: "25/05/2026",
    sections: [
      {
        title: "Family Bank update",
        items: [
          "Added Family game cash deposit and withdrawal with full UI integration.",
          "Added USD balance retrieval, withdrawal, and swap features in Family Bank.",
          "Added FamilyBankHistoryPopup to log all family treasury transactions.",
          "Added family tax calculations and native balance handling.",
          "Added treasury display to the family detail header.",
          "Added Seed log type with new user protocol styling for seeded entries.",
        ],
      },
      {
        title: "Family Tax integration",
        items: [
          "Crime success and garage sell popups now display family tax calculations.",
          "Added new family tax styling across affected popups.",
        ],
      },
      {
        title: "Improvements & fixes",
        items: [
          "Simplified Leader dropdown member selection flow.",
          "Updated Family promotion styling with refreshed detail value design.",
          "Optimized top-three calculation in the Family page for better performance.",
        ],
      },
    ],
  },
  {
    version: "0.845",
    date: "20/05/2026",
    sections: [
      {
        title: "XP Market update",
        items: [
          "Added dynamic next-bid pricing in the XP market item detail panel.",
          "Added wei-precision token approvals for more accurate bidding.",
        ],
      },
    ],
  },
  {
    version: "0.844",
    date: "09/05/2026",
    sections: [
      {
        title: "Lottery Hall update",
        items: [
          "Added new Lottery Hall game mode with entry, history, and status panels.",
          "Added ticket purchase flow with cash balance display, max button, and ticket asset.",
          "Added participant display and real-time sidebar info with updated ticket/cash formatting.",
          "Added round finish info and owner profit tracking to the history panel.",
          "Improved HistoryPanel layout with clearer status labels and refined typography.",
        ],
      },
    ],
  },
  {
    version: "0.843",
    date: "23/04/2026",
    sections: [
      {
        title: "Bullet management update",
        items: [
          "Added bullet deposit and withdrawal flow in the Bullet panel.",
          "Added bullet token routing and contract interactions with decimals handling.",
          "Added trading integration in the Bullet panel and landing token info with chain-aware URLs and dynamic icons.",
        ],
      },
    ],
  },
  {
    version: "0.842",
    date: "17/04/2026",
    sections: [
      {
        title: "Economy & management update",
        items: [
          "Added city owner fee management in Bank.",
          "Added Manage Transfer Fee popup and fee update flow.",
          "Added Manage Shop with city cost price update controls.",
          "Added Epoch 3 option in vault payout selector.",
          "Improved LandingVault countdown rendering behavior.",
        ],
      },
    ],
  },
  {
    version: "0.841",
    date: "21/02/2026",
    sections: [
      {
        title: "Systems expansion update",
        items: [
          "Added Safehouse status and gameplay restrictions.",
          "Added Detective Agency gameplay (hiring, status tracking, management popup, city-based costs).",
          "Added Car Crusher feature (selection flow, cooldown management, pagination, bulk repair/actions).",
          "Added RaceXP/BustOut helper bot functionality and related UI flows.",
          "Added Epoch 2 option in vault payout selector.",
          "Updated vault payout cycle handling.",
        ],
      },
    ],
  },
  {
    version: "0.840",
    date: "29/01/2026",
    sections: [
      {
        title: "Organized Crime update",
        items: [
          "Added Organized Crime party creation and lobby state actions (start/finish/claim).",
          "Added lobby chat improvements and police reports enhancements.",
          "Added reward claiming flow and improved reward calculations.",
          "Added lobby status, cancellation, and rejoin checks.",
          "Added health checks, travel restrictions, and max cash limits.",
          "Improved Organized Crime UI responsiveness and component structure.",
        ],
      },
    ],
  },
  {
    version: "0.839",
    date: "06/01/2026",
    sections: [
      {
        title: "Vault & payout update",
        items: [
          "Refactored LandingVault and useNextVaultPayoutDate for more accurate payout timing.",
          "Added payout history with epoch-based retrieval and pagination.",
          "Added epoch selector and improved countdown display precision.",
          "Moved vault balance and token price handling into global state.",
          "Updated vault percentage/reference handling for payout accuracy.",
        ],
      },
    ],
  },
  {
    version: "0.838",
    date: "14/12/2025",
    sections: [
      {
        title: "New features",
        items: [
          "Added Rank activation flow (including missing stake amount action and rank progression fixes).",
          "Added pre-game vault activation foundations (vault payout end-date logic and payout timing refactor).",
          "Added related UI/logic adjustments for staking and vault countdown consistency.",
        ],
      },
    ],
  },
  {
    version: "0.837",
    date: "12/09/2025",
    sections: [
      {
        title: "New features",
        items: ["Added Rank activation", "Added Pre-game vault activation"],
      },
    ],
  },
  {
    version: "0.836",
    date: "11/06/2025",
    sections: [
      {
        title: "New features",
        items: ["Added story mode", "Added referral system"],
      },
    ],
  },
  {
    version: "0.835",
    date: "10/21/2025",
    sections: [
      {
        title: "New features",
        items: ["Added Weekly missions", "Assigned new avatars to all users"],
      },
    ],
  },
  {
    version: "0.834",
    date: "6/10/2025",
    sections: [
      {
        title: "Balancing update",
        items: [
          "Reduced 24h building yield with 28%",
          "Decreased building upgrade price with 70%",
          "Added GI Credits to crates",
          "Added Subscription items to crates",
          "Removed OG Nfts from crates",
          "You can now extend your subscription by renewing it.",
          "Subscriptions can now be inventory items. If you have one of these you can stock it, activate it or transfer it.",
        ],
      },
    ],
  },
  {
    version: "0.833",
    date: "30/09/2025",
    sections: [
      {
        title: "Quality of life updates",
        items: [
          "Added label option to garage.",
          "Removed email notice on bust outs.",
          "Improved caching setup and fixed on-site performance.",
        ],
      },
    ],
  },
  {
    version: "0.832",
    date: "25/09/2025",
    sections: [
      {
        title: "MAFIA Update",
        items: [
          "Added game intelligence feature",
          "Added GI Credit asset",
          "Added new subscription plans (Player+ and Unlimited)",
        ],
      },
    ],
  },
  {
    version: "0.831",
    date: "21/09/2025",
    sections: [
      {
        title: "Open source scripting",
        items: ["Added scripting tools to documentation"],
      },
    ],
  },
  {
    version: "0.830",
    date: "19/09/2025",
    sections: [
      {
        title: "Worth update",
        items: [
          "Spent helper credits now contribute to your worth points",
          "30 day historic spend has been credited",
        ],
      },
    ],
  },
  {
    version: "0.829",
    date: "19/09/2025",
    sections: [
      {
        title: "Strength update",
        items: [
          "Added defense and offense values",
          "Manage your equipment",
          "All equipment setups are now city based",
          "Equipment no longer contributes to your worth score",
          "Equipment changes add a 3 hour cooldown",
          "On site metrics page added to track staked tokens, bullets, cash & helper credits",
          "Race XP added to worth",
          "Shop owner profits reduced from 20% to 10% of sales.",
        ],
      },
    ],
  },
  {
    version: "0.828",
    date: "09/09/2025",
    sections: [
      {
        title: "Bodyguard training balance",
        items: ["Reduced cost of training with 75%"],
      },
    ],
  },
  {
    version: "0.827",
    date: "05/09/2025",
    sections: [
      {
        title: "MAFIA Update",
        items: [
          "Added on-site email communication system",
          "Added real-time chat sidebar",
          "Added bodyguard training ability",
          "Bodyguards added to shop",
        ],
      },
    ],
  },
  {
    version: "0.826",
    date: "29/08/2025",
    sections: [
      {
        title: "MAFIA Shop",
        items: [
          "Added shop business",
          "Users can now buy guns, transport, armor and more.",
          "Owners get 20% of sales price",
          "8 hour re-stock cooldown",
          "Limited stock amount per shop item",
        ],
      },
    ],
  },
  {
    version: "0.825",
    date: "22/08/2025",
    sections: [
      {
        title: "Jail update",
        items: [
          "Changed ability to navigate more pages while in jail",
          "Users can now navigate and use all functions not related to earning XP",
        ],
      },
      {
        title: "Jackpot Hall update",
        items: [
          "Added Jackpot casino",
          "Added ability to wager in-game assets against other players",
          "Items eligible: Cash, Helper credits, Shop items, Mafia token, keys & perk boxes",
          "3% fee goes to owner",
        ],
      },
    ],
  },
  {
    version: "0.824",
    date: "19/08/2025",
    sections: [
      {
        title: "Helper bot balancing",
        items: [
          "Increased upper limit to 5000 credits",
          "Increased kill skill bot average success chance from 4% to 12%",
          "Decreased average bullet price on bullet bot from 650 to 200",
          "Added cash bonus ability to car helper bot for every car stolen above 13 cars",
        ],
      },
    ],
  },
  {
    version: "0.823",
    date: "14/08/2025",
    sections: [
      {
        title: "Added perk features to Helper bots",
        items: [
          "You can now combine up to 4 perks per helper bot",
          "Perks greatly impact the outcome rewards of helper bots",
        ],
      },
    ],
  },
  {
    version: "0.822",
    date: "09/08/2025",
    sections: [
      {
        title: "Perk update",
        items: [
          "Added perk boxes",
          "Added more than 100 unique perks that you can use to impact your gameplay",
          "Added free-claim converter of perk boxes",
          "Added MAFIA staking together with Perk activation",
        ],
      },
    ],
  },
  {
    version: "0.821",
    date: "25/07/2025",
    sections: [
      {
        title: "Worth balance",
        items: [
          "Added Kill skill to worth",
          "Added Bust out skill to worth",
          "Fixed issue with cars to returning to garage after race",
          "Fixed bidding issue on XP market auction",
        ],
      },
    ],
  },
  {
    version: "0.820",
    date: "16/06/2025",
    sections: [
      {
        title: "Race update",
        items: [
          "Added ability to Create or join races",
          "Added new XP type Race XP",
          "Added ability to lose health",
        ],
      },
    ],
  },
  {
    version: "0.819",
    date: "7/06/2025",
    sections: [
      {
        title: "Hospital business",
        items: [
          "Added hospital business",
          "Purchase health units up to 1000 max.",
          "Added ability to convert health bulk items to liquid units.",
          "Hospital owners get 10% of health cash purchases",
          "All accounts gets 50 health as starting point",
        ],
      },
    ],
  },
  {
    version: "0.818",
    date: "7/06/2025",
    sections: [
      {
        title: "Hospital business",
        items: [
          "Added hospital business",
          "Purchase health units up to 1000 max.",
          "Added ability to convert health bulk items to liquid units.",
          "Hospital owners get 10% of health cash purchases",
          "All accounts gets 50 health as starting point",
        ],
      },
    ],
  },
  {
    version: "0.817",
    date: "3/06/2025",
    sections: [
      {
        title: "XP Market update",
        items: [
          "Added XP marketplace",
          "Ability to list Rank XP, Kill XP, Race XP and Bust out XP for sale",
          "All sales function as auctions",
          "All successful sales pay a 30% fee",
          "Each new bid adds 60 minutes to the timer",
          "Each new bid requires a 5% increase",
        ],
      },
    ],
  },
  {
    version: "0.816",
    date: "25/05/2025",
    sections: [
      {
        title: "Casino balance update",
        items: [
          "Removed ability to keep a casino closed",
          "Casinos will have 1 hour closing time after ownership transfer",
        ],
      },
    ],
  },
  {
    version: "0.815",
    date: "23/05/2025",
    sections: [
      {
        title: "Misc. updates",
        items: [
          "Added bust out XP",
          "Bulk sell option added to garage",
          "To activate player+ you will use 1 key",
          "Key claim has been removed from player+",
          "Removed bullets from crates",
          "Added MAFIA tokens to crates",
          "Added keys to crates",
          "Added OG NFTs to crates",
          "Added Shop items to crates",
          "Added Noti credits to crates",
          "Added bodyguards to crates",
        ],
      },
    ],
  },
  {
    version: "0.814",
    date: "21/05/2025",
    sections: [
      {
        title: "Balance update",
        items: [
          "Map building yield reduced with 30%",
          "Bullet prices reduced with 40%",
          "Removed failed option for buying bullets",
          "Bulletfactory owners fee increased from 1% to 2%",
          "Bank business owners fee increased from 2% to 3%",
          "Failed smuggling attempts now only give 20 min cooldown",
          "Smuggling business owners fee increased from 1% to 2%",
          "Updated all helperbots to reflect changes",
          "Increased cash reward on regular crimes by 300%",
        ],
      },
    ],
  },
  {
    version: "0.813",
    date: "15/05/2025",
    sections: [
      {
        title: "Worth page",
        items: ["Added ability to see what assets give you worth points"],
      },
    ],
  },
  {
    version: "0.812",
    date: "7/05/2025",
    sections: [
      {
        title: "Bank business",
        items: [
          "Added bank business",
          "Users are now able to transfer cash between accounts",
          "Cash transfer fee 10%",
          "Bank owners get 2% of the fee",
          "15 min cooldown between cash transfers",
          "Travel XP added",
        ],
      },
    ],
  },
  {
    version: "0.811",
    date: "5/04/2025",
    sections: [
      {
        title: "Bullet factory",
        items: [
          "Produce bullet stock every 120 min",
          "Bullet price moves randomly per generation within a range",
          "Amount of bullets produced per generation is also random within a range",
          "Purchase cooldown is 2 hours",
          "Bullet factory owners get 1% cash fee and 1% bullet fee.",
          "Added ability to deposit bullet bulk items into liquid units",
        ],
      },
    ],
  },
  {
    version: "0.810",
    date: "2/04/2025",
    sections: [
      {
        title: "Rank balancing",
        items: [
          "Added ability to still manual rank while having active helper bots",
          "Ranking while having helper bots activated now gives 20% of normal XP",
        ],
      },
    ],
  },
  {
    version: "0.809",
    date: "17/03/2025",
    sections: [
      {
        title: "Ranking is now live!",
        items: [
          "Updated main website design frame to left side menu",
          "Added ability to perform crimes",
          "Added ability to earn Rank XP",
          "Added ability to travel",
          "Added ability to go to jail",
          "Added garage",
          "Added ability to train kill skill xp",
          "Added ability to smuggle booze or narcotics",
          "Added helper bots",
          "Added ability to bust other players out of jail",
          "Added ranking leaderboard",
        ],
      },
    ],
  },
  {
    version: "0.808",
    date: "06/02/2025",
    sections: [
      {
        title: "Slot machines are live",
        items: [
          "Slotmachine casino business now available",
          "RTP 95%",
          "3 wheels and 1 line",
          "Up to 10 auto spins",
          "Max win 500x",
          "Owners can set their own min and max bets.",
        ],
      },
    ],
  },
  {
    version: "0.807",
    date: "06/02/2025",
    sections: [
      {
        title: "Misc. updates",
        items: [
          "Increased roulette fee from 0.5% to 1%",
          "Added cancellation fee of 1.5% to liquidity positions on Exchange",
          "Added Helper credits to Exchange converter",
          "Updated rank structure to contain 30 ranks",
        ],
      },
    ],
  },
  {
    version: "0.806",
    date: "26/01/2025",
    sections: [
      {
        title: "Roulette casino live",
        items: [
          "Double zero american roulette style",
          "RTP 95%",
          "Owners can manage min and max bets",
        ],
      },
    ],
  },
  {
    version: "0.805",
    date: "21/01/2025",
    sections: [
      {
        title: "Cash history page",
        items: [
          "Latest 20 balance changes to your cash is logged",
          "Track all your income and expenses",
        ],
      },
    ],
  },
  {
    version: "0.804",
    date: "21/01/2025",
    sections: [
      {
        title: "Misc. updates",
        items: [
          "Re-enabled converter feature in Exchange",
          "Implemented dynamics price offers to converter based on exchange listings",
          "Deployed Marketing DAO",
        ],
      },
    ],
  },
  {
    version: "0.803",
    date: "14/01/2025",
    sections: [
      {
        title: "OTC Exchange update",
        items: [
          "Added ability for users to create and accept OTC offers",
          "Added compatibility with any game item",
          "Added dynamic cash fee based on traded item",
        ],
      },
    ],
  },
  {
    version: "0.802",
    date: "26/12/2024",
    sections: [
      {
        title: "Metaverse map live",
        items: [
          "7,000 unique metaverse tiles available across 11 cities",
          "Claim a metaverse tile by using a key",
          "Upgrade your buildings to earn defense, offense and yield.",
          "Added city developer role",
          "Added vault suspension feature",
        ],
      },
    ],
  },
  {
    version: "0.801",
    date: "10/12/2024",
    sections: [
      {
        title: "Exchange is now live",
        items: [
          "Deposit feature. Buy cash directly from other users",
          "Withdraw feature. Sell your cash as limit sells to the protocol or other users",
          "All cash sales are done in MAFIA tokens. Sellers receive tokens.",
          "Sellers manage their own liquidity positions and ratio prices.",
          "Added city developer role",
          "Added vault suspension feature",
          "Update to vault splitter. 70% to vault, 28% to Exchange buys and 2% to DAO",
        ],
      },
    ],
  },
];

export const UPDATES_FOOTER_TEXT = {
  description:
    "Stay up to date with the latest changes and improvements to PlayMafia. Follow us on our social channels for real-time updates.",
  nextUpdate: "Coming soon with enhanced gameplay features and new content.",
} as const;
