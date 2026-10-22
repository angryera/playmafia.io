// Text imported from UPDATED TOS MAFIA (2).docx, version 4.2.
export type TermsBlock =
  | { kind: 'paragraph'; text: string; emphasis?: string }
  | { kind: 'ordered' | 'unordered'; items: string[] };

export interface TermsSection {
  heading: string;
  blocks: TermsBlock[];
}

export const termsSections: TermsSection[] = [
  {
    "heading": "1. Definitions",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "For purposes of these Terms of Service (\"Terms\"):"
      },
      {
        "kind": "paragraph",
        "text": "\"Playmafia.io,\" \"we,\" \"our,\" or \"us\" refers to the Playmafia.io platform and the operator responsible for the relevant services.",
        "emphasis": "\"Playmafia.io,\" \"we,\" \"our,\" or \"us\""
      },
      {
        "kind": "paragraph",
        "text": "\"Platform\" or \"Game\" means the Playmafia.io website, browser-based game, interfaces, software, Smart Contracts, and associated services.",
        "emphasis": "\"Platform\" or \"Game\""
      },
      {
        "kind": "paragraph",
        "text": "\"Player\" or \"you\" means an individual accessing or using the Platform.",
        "emphasis": "\"Player\" or \"you\""
      },
      {
        "kind": "paragraph",
        "text": "\"Account\" means a Player's game identity and associated progression, experience, Rank, and gameplay records, as recognized by applicable Smart Contracts and Official Game Rules.",
        "emphasis": "\"Account\""
      },
      {
        "kind": "paragraph",
        "text": "\"Character\" means a Player's in-game identity or gameplay unit through which progression, equipment, eligible assets, and PvP mechanics are managed.",
        "emphasis": "\"Character\""
      },
      {
        "kind": "paragraph",
        "text": "\"Wallet\" means a compatible third-party blockchain wallet controlled by a Player.",
        "emphasis": "\"Wallet\""
      },
      {
        "kind": "paragraph",
        "text": "\"Smart Contract\" means blockchain-deployed software used to execute or record gameplay, ownership, payments, rewards, transfers, and related operations.",
        "emphasis": "\"Smart Contract\""
      },
      {
        "kind": "paragraph",
        "text": "\"XP\" or \"Experience Points\" means progression earned or recorded through eligible gameplay activity and blockchain transactions.",
        "emphasis": "\"XP\" or \"Experience Points\""
      },
      {
        "kind": "paragraph",
        "text": "\"Rank\" means a Character's progression or classification level under the Official Game Rules.",
        "emphasis": "\"Rank\""
      },
      {
        "kind": "paragraph",
        "text": "\"Account Strength\" means the strength, capabilities, or other gameplay attributes assigned to a Character.",
        "emphasis": "\"Account Strength\""
      },
      {
        "kind": "paragraph",
        "text": "\"XP Market\" means the Playmafia.io feature through which eligible Players may list and transfer supported Accounts or account-progression rights, including associated XP and Rank, in exchange for cryptocurrency.",
        "emphasis": "\"XP Market\""
      },
      {
        "kind": "paragraph",
        "text": "\"Account Transfer\" means an authorized transfer of a supported Account or its transferable progression rights through the XP Market or another expressly permitted mechanism.",
        "emphasis": "\"Account Transfer\""
      },
      {
        "kind": "paragraph",
        "text": "\"Cash\" means Playmafia.io's in-game currency or accounting unit, as implemented through applicable Smart Contracts.",
        "emphasis": "\"Cash\""
      },
      {
        "kind": "paragraph",
        "text": "\"Cryptocurrency\" means a blockchain-based token or other digital asset transferable through a supported network.",
        "emphasis": "\"Cryptocurrency\""
      },
      {
        "kind": "paragraph",
        "text": "\"Game Token\" means any token issued or designated for use in connection with Playmafia.io.",
        "emphasis": "\"Game Token\""
      },
      {
        "kind": "paragraph",
        "text": "\"NFT\" means a non-fungible token associated with a digital item, ownership record, right, or gameplay function.",
        "emphasis": "\"NFT\""
      },
      {
        "kind": "paragraph",
        "text": "\"Paid Feature\" means an optional feature, upgrade, item, progression benefit, or other functionality acquired through payment.",
        "emphasis": "\"Paid Feature\""
      },
      {
        "kind": "paragraph",
        "text": "\"PvP\" means player-versus-player gameplay, including attacks, combat resolution, Character defeats, and related consequences.",
        "emphasis": "\"PvP\""
      },
      {
        "kind": "paragraph",
        "text": "\"Bounty\" means a cryptocurrency reward assigned to a Character or qualifying PvP objective.",
        "emphasis": "\"Bounty\""
      },
      {
        "kind": "paragraph",
        "text": "\"Lootable Character Assets\" means assets assigned to a Character and designated as subject to loss or transfer following a qualifying PvP defeat.",
        "emphasis": "\"Lootable Character Assets\""
      },
      {
        "kind": "paragraph",
        "text": "\"Virtual Business\" means an eligible Player-owned in-game business, including roulette tables, slot machines, lotteries, Banks, or other supported operations.",
        "emphasis": "\"Virtual Business\""
      },
      {
        "kind": "paragraph",
        "text": "\"Marketplace\" means Playmafia.io functionality facilitating listings, purchases, sales, or transfers of eligible assets between Players.",
        "emphasis": "\"Marketplace\""
      },
      {
        "kind": "paragraph",
        "text": "\"Official Game Rules\" means published gameplay rules, Smart Contract parameters, feature descriptions, eligibility conditions, and other applicable instructions.",
        "emphasis": "\"Official Game Rules\""
      },
      {
        "kind": "paragraph",
        "text": "\"Gas Fees\" means blockchain transaction fees charged by the applicable network or validators.",
        "emphasis": "\"Gas Fees\""
      },
      {
        "kind": "paragraph",
        "text": "\"Applicable Law\" means laws, regulations, orders, and binding legal requirements applicable to Playmafia.io, a Player, a transaction, or a feature.",
        "emphasis": "\"Applicable Law\""
      }
    ]
  },
  {
    "heading": "2. Acceptance of Terms",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "By accessing Playmafia.io, connecting a Wallet, using an Account, interacting with supported Smart Contracts, or participating in the Game, you agree to these Terms and applicable Official Game Rules."
      },
      {
        "kind": "paragraph",
        "text": "If you do not agree, you must not use the Platform."
      },
      {
        "kind": "paragraph",
        "text": "Certain blockchain transactions are irreversible and may remain recorded on public blockchains after you stop using Playmafia.io."
      },
      {
        "kind": "paragraph",
        "text": "Direct Smart Contract interactions outside the official website may still produce technical and financial consequences."
      }
    ]
  },
  {
    "heading": "3. Eligibility and Age Requirements",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io is intended exclusively for adults who have reached the age of majority in their jurisdiction and are legally permitted to access the relevant features."
      },
      {
        "kind": "paragraph",
        "text": "By using the Platform, you represent that you:"
      },
      {
        "kind": "ordered",
        "items": [
          "Are legally an adult.",
          "Have legal capacity to accept these Terms.",
          "May lawfully participate from your location.",
          "Are not prohibited by sanctions or other Applicable Law.",
          "Will not permit ineligible persons to use your Account or Wallet connection."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io may permit Wallet-based access without routine identity or age verification."
      },
      {
        "kind": "paragraph",
        "text": "The absence of routine verification does not eliminate eligibility requirements or legally required compliance obligations."
      },
      {
        "kind": "paragraph",
        "text": "Verification or restrictions may be introduced where required by Applicable Law."
      }
    ]
  },
  {
    "heading": "4. Geographic Restrictions",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "The availability of Playmafia.io does not mean every feature is lawful in every jurisdiction."
      },
      {
        "kind": "paragraph",
        "text": "Cryptocurrency Bounties, chance-based gameplay, Virtual Businesses, Paid Features, Marketplace activity, and XP Market transactions may be restricted in particular locations."
      },
      {
        "kind": "paragraph",
        "text": "Players must comply with Applicable Law and must not deliberately circumvent legally required restrictions."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io may implement geographic restrictions, Wallet restrictions, or feature-specific eligibility conditions."
      }
    ]
  },
  {
    "heading": "5. Nature of the Platform",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io is a browser-based, blockchain-integrated game involving progression, competitive gameplay, optional purchases, transferable digital assets, and Player-controlled economic activities."
      },
      {
        "kind": "paragraph",
        "text": "Features may include:"
      },
      {
        "kind": "unordered",
        "items": [
          "Free gameplay and Character progression.",
          "XP and Rank earned through gameplay.",
          "Optional paid progression and power upgrades.",
          "An XP Market for selling eligible Account progression.",
          "Weapons, ammunition, equipment, and consumables.",
          "Deterministic PvP combat.",
          "Cryptocurrency-funded Bounties.",
          "Full-Loot PvP.",
          "NFTs and transferable digital assets.",
          "An in-game Cash economy.",
          "Player-owned Virtual Businesses.",
          "Roulette, slots, and lotteries.",
          "Marketplace and direct Player-to-Player transfers.",
          "Tournaments and other reward systems."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Feature availability may vary by network, jurisdiction, eligibility, or technical conditions."
      }
    ]
  },
  {
    "heading": "6. Free Gameplay and Optional Paid Features",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io provides a route to participate in ordinary gameplay, develop a Character, earn XP, progress through Ranks, engage in eligible PvP, and claim qualifying Bounties without purchasing optional Paid Features."
      },
      {
        "kind": "paragraph",
        "text": "Players may incur blockchain Gas Fees."
      },
      {
        "kind": "paragraph",
        "text": "Optional Paid Features may provide:"
      },
      {
        "kind": "ordered",
        "items": [
          "Higher starting Rank.",
          "Accelerated progression.",
          "Increased Account Strength.",
          "Weapons, equipment, ammunition, and consumables.",
          "Additional gameplay capabilities.",
          "Other disclosed benefits."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Paid Features may provide genuine competitive advantages.",
        "emphasis": "Paid Features may provide genuine competitive advantages."
      },
      {
        "kind": "paragraph",
        "text": "Paying and non-paying Players are not guaranteed identical capabilities, progression speeds, or competitive prospects."
      },
      {
        "kind": "paragraph",
        "text": "Payment does not guarantee victory, Bounty earnings, recovery of purchase costs, or positive financial returns."
      },
      {
        "kind": "paragraph",
        "text": "Progression obtained through ordinary gameplay may also become eligible for sale through the XP Market."
      }
    ]
  },
  {
    "heading": "7. Wallets and Noncustodial Operation",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Players connect compatible Wallets to access blockchain functionality."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io does not ordinarily hold Players' private keys or exercise custody over their personal Wallets."
      },
      {
        "kind": "paragraph",
        "text": "Players are responsible for protecting Wallet credentials, reviewing transactions, understanding Smart Contract permissions, selecting compatible networks, and paying applicable Gas Fees."
      },
      {
        "kind": "paragraph",
        "text": "An authorized XP Market Account Transfer does not, by itself, require or authorize transferring a Wallet's private keys or seed phrase.",
        "emphasis": "An authorized XP Market Account Transfer does not, by itself, require or authorize transferring a Wallet's private keys or seed phrase."
      },
      {
        "kind": "paragraph",
        "text": "Unless the applicable transfer mechanism expressly provides otherwise, an Account Transfer concerns the supported game identity or progression rights, not every asset held in the seller's Wallet."
      },
      {
        "kind": "paragraph",
        "text": "Players must not disclose private keys or seed phrases to buyers."
      },
      {
        "kind": "paragraph",
        "text": "Blockchain transactions may be irreversible, and asset recovery is not guaranteed."
      }
    ]
  },
  {
    "heading": "8. Character Progression, XP, Rank, and Account Strength",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Characters develop through gameplay activity, eligible blockchain transactions, progression mechanics, equipment, upgrades, and other factors established by the Official Game Rules."
      },
      {
        "kind": "paragraph",
        "text": "XP may be earned through ordinary gameplay without purchasing optional Paid Features."
      },
      {
        "kind": "paragraph",
        "text": "Rank and Account Strength are related but distinct concepts."
      },
      {
        "kind": "paragraph",
        "text": "Players of the same Rank may possess different equipment, capabilities, or Account Strength."
      },
      {
        "kind": "paragraph",
        "text": "A Player may purchase a higher starting Rank where offered."
      },
      {
        "kind": "paragraph",
        "text": "A Player may also acquire an eligible Account with previously earned XP or Rank through the XP Market."
      },
      {
        "kind": "paragraph",
        "text": "Progression formulas, Rank requirements, strength calculations, and equipment effects may be adjusted where permitted by the implemented Smart Contracts, these Terms, and Applicable Law."
      }
    ]
  },
  {
    "heading": "9. PvP Eligibility and Rank Restrictions",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "PvP attacks are subject to Rank-based eligibility conditions established by the Official Game Rules and implemented Smart Contracts."
      },
      {
        "kind": "paragraph",
        "text": "Permitted attack ranges may include same-Rank opponents, opponents within a specified Rank difference, opponents of the same or higher Rank, or other expressly published conditions."
      },
      {
        "kind": "paragraph",
        "text": "The exact permitted attack range must be disclosed in the current Official Game Rules."
      },
      {
        "kind": "paragraph",
        "text": "Players cannot validly attack Characters outside applicable eligibility conditions."
      },
      {
        "kind": "paragraph",
        "text": "A Rank acquired through an XP Market purchase is subject to the same PvP eligibility rules as a Rank earned through gameplay or obtained through an optional Paid Feature, unless a specific exception is expressly disclosed.",
        "emphasis": "A Rank acquired through an XP Market purchase is subject to the same PvP eligibility rules as a Rank earned through gameplay or obtained through an optional Paid Feature"
      },
      {
        "kind": "paragraph",
        "text": "Material changes affecting PvP eligibility or asset exposure will be communicated where reasonably practicable and legally required."
      }
    ]
  },
  {
    "heading": "10. Deterministic PvP Combat",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io's PvP combat resolution is designed to operate without randomized combat success rolls."
      },
      {
        "kind": "paragraph",
        "text": "Combat outcomes are determined by implemented mechanics, including Account Strength, progression, equipment, ammunition, offensive and defensive configurations, preparation, and strategic decisions."
      },
      {
        "kind": "paragraph",
        "text": "Combat is not necessarily evenly matched."
      },
      {
        "kind": "paragraph",
        "text": "Paid upgrades, accumulated progression, and purchased Accounts may influence competitive capabilities."
      },
      {
        "kind": "paragraph",
        "text": "Deterministic resolution does not guarantee that every Player can predict an outcome without knowing all relevant information."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io intends PvP to function as competitive, progression-based gameplay. This description does not guarantee any particular regulatory classification."
      }
    ]
  },
  {
    "heading": "11. Cryptocurrency Bounty System",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Eligible Characters may carry cryptocurrency Bounties."
      },
      {
        "kind": "paragraph",
        "text": "Bounty amounts may vary according to Character strength, progression, available funding, economic formulas, or other published Game Rules."
      },
      {
        "kind": "paragraph",
        "text": "A Player may claim an eligible Bounty by defeating the relevant target and satisfying applicable Smart Contract conditions."
      },
      {
        "kind": "paragraph",
        "text": "Cryptocurrency Bounties may have real-world monetary value."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io does not guarantee successful Bounty claims, fixed reward values, recovery of gameplay expenses, or profitability."
      },
      {
        "kind": "paragraph",
        "text": "Bounty allocation, eligibility, payout, expiry, and claim procedures are governed by the applicable Smart Contracts and Official Game Rules."
      }
    ]
  },
  {
    "heading": "12. Funding of Cryptocurrency Bounties",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "A portion of payments for optional Paid Features may be allocated to the cryptocurrency Bounty system."
      },
      {
        "kind": "paragraph",
        "text": "Other disclosed funding sources may be used."
      },
      {
        "kind": "paragraph",
        "text": "Allocation percentages, timing, methods, and destinations are determined by applicable Smart Contracts and economic rules."
      },
      {
        "kind": "paragraph",
        "text": "Purchasing a Paid Feature does not itself constitute placing a wager on a specified PvP outcome or entitle the purchaser to a particular Bounty."
      },
      {
        "kind": "paragraph",
        "text": "Paid Features may improve competitive capabilities but do not guarantee successful claims."
      },
      {
        "kind": "paragraph",
        "text": "Eligible Players may participate in PvP and claim Bounties without purchasing Paid Features, subject to Gas Fees and Official Game Rules."
      }
    ]
  },
  {
    "heading": "13. No Mandatory Paid Entry to PvP Bounties",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Purchasing an optional Paid Feature or an Account through the XP Market is not a mandatory condition of participating in eligible PvP or claiming a qualifying Bounty."
      },
      {
        "kind": "paragraph",
        "text": "Players may develop their own Accounts through ordinary gameplay."
      },
      {
        "kind": "paragraph",
        "text": "Blockchain transactions may require Gas Fees."
      },
      {
        "kind": "paragraph",
        "text": "Whether any fee, asset expenditure, or participation condition constitutes legally relevant consideration depends on Applicable Law."
      },
      {
        "kind": "paragraph",
        "text": "Participation conditions may be modified or restricted where legally necessary."
      }
    ]
  },
  {
    "heading": "14. Equipment, Ammunition, and Gameplay Resources",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Players may acquire weapons, ammunition, equipment, consumables, and other resources using Cash, cryptocurrency, gameplay rewards, or other supported methods."
      },
      {
        "kind": "paragraph",
        "text": "Resources may improve competitive capabilities or facilitate PvP attacks."
      },
      {
        "kind": "paragraph",
        "text": "They may be consumed, damaged, transferred, lost, or otherwise affected through gameplay."
      },
      {
        "kind": "paragraph",
        "text": "Purchasing or obtaining resources does not guarantee Bounty earnings."
      },
      {
        "kind": "paragraph",
        "text": "Equipment statistics and resource requirements may change under applicable rules."
      }
    ]
  },
  {
    "heading": "15. Character Asset Assignment",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "A Player's Wallet may contain assets that are not assigned to the Player's Character."
      },
      {
        "kind": "paragraph",
        "text": "Only assets designated as eligible and assigned to a Character are exposed to Character-based loot mechanics."
      },
      {
        "kind": "paragraph",
        "text": "A PvP defeat does not automatically transfer every asset held in the connected Wallet."
      },
      {
        "kind": "paragraph",
        "text": "Players are responsible for understanding which assets they assign to Characters and the associated risks."
      },
      {
        "kind": "paragraph",
        "text": "Account Transfers through the XP Market and transfers resulting from Full-Loot PvP are distinct mechanisms.",
        "emphasis": "Account Transfers through the XP Market and transfers resulting from Full-Loot PvP are distinct mechanisms."
      },
      {
        "kind": "paragraph",
        "text": "Whether any asset accompanies an Account Transfer is determined by the applicable XP Market rules and Smart Contracts."
      }
    ]
  },
  {
    "heading": "16. Full-Loot PvP",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Following a valid qualifying Character defeat, the victorious Player may receive 100% of the defeated Character's eligible Lootable Character Assets."
      },
      {
        "kind": "paragraph",
        "text": "Eligible assets may include weapons, equipment, Cash, NFTs, assigned cryptocurrency or tokens, Virtual Business ownership, and other designated assets."
      },
      {
        "kind": "paragraph",
        "text": "Only assets subject to the applicable loot rules are transferred."
      },
      {
        "kind": "paragraph",
        "text": "Assets not assigned to the Character, protected under the Game Rules, or otherwise ineligible for loot are not automatically transferred."
      },
      {
        "kind": "paragraph",
        "text": "Players who assign valuable assets to Characters accept the risk of losing those assets through valid PvP gameplay."
      },
      {
        "kind": "paragraph",
        "text": "Asset recovery is not guaranteed."
      }
    ]
  },
  {
    "heading": "17. Risks of Initiating PvP",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "PvP attacks may require ammunition, equipment, Cash, Gas Fees, or other resources."
      },
      {
        "kind": "paragraph",
        "text": "An unsuccessful attack may consume resources or trigger additional consequences under implemented rules."
      },
      {
        "kind": "paragraph",
        "text": "The consequences of failed attacks are governed by the applicable Smart Contracts and Official Game Rules."
      },
      {
        "kind": "paragraph",
        "text": "These Terms do not establish that an unsuccessful attacker automatically forfeits cryptocurrency, NFTs, or other assets beyond those expressly exposed under the applicable mechanics."
      }
    ]
  },
  {
    "heading": "18. Virtual Business Ownership",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Eligible Players may own Virtual Businesses through supported Smart Contracts."
      },
      {
        "kind": "paragraph",
        "text": "Virtual Businesses may include roulette tables, slot machines, lotteries, Banks, and other supported operations."
      },
      {
        "kind": "paragraph",
        "text": "Ownership may provide rights to receive designated in-game revenue, configure permitted operating parameters, or transfer ownership."
      },
      {
        "kind": "paragraph",
        "text": "These rights are defined by applicable Smart Contracts and Game Rules."
      },
      {
        "kind": "paragraph",
        "text": "Virtual Businesses are gameplay assets and do not necessarily represent ownership of physical property, a regulated financial institution, or an off-platform business."
      }
    ]
  },
  {
    "heading": "19. Forcible Transfer of Virtual Businesses",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "A Virtual Business designated as a Lootable Character Asset may transfer to the victorious Player following a valid qualifying PvP defeat."
      },
      {
        "kind": "paragraph",
        "text": "Such transfers may occur without the defeated owner's separate consent at the moment of defeat because they are disclosed gameplay consequences."
      },
      {
        "kind": "paragraph",
        "text": "Profits validly withdrawn before the ownership transfer remain with the previous owner.",
        "emphasis": "Profits validly withdrawn before the ownership transfer remain with the previous owner."
      },
      {
        "kind": "paragraph",
        "text": "The treatment of unwithdrawn profits, pending payouts, unsettled transactions, liabilities, and outstanding obligations is governed by relevant Smart Contracts and published Game Rules."
      },
      {
        "kind": "paragraph",
        "text": "Future revenue and business value are not guaranteed."
      }
    ]
  },
  {
    "heading": "20. In-Game Currency: Cash",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Cash is an in-game currency or accounting unit used within Playmafia.io."
      },
      {
        "kind": "paragraph",
        "text": "Players may earn Cash through ordinary gameplay without purchasing Paid Features, although Gas Fees may apply."
      },
      {
        "kind": "paragraph",
        "text": "Cash may be used for equipment, ammunition, gameplay actions, Virtual Business activity, roulette, slots, lotteries, Marketplace transactions, and other permitted purposes."
      },
      {
        "kind": "paragraph",
        "text": "Cash is not legal tender."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io does not currently guarantee redemption at a fixed cryptocurrency or fiat-currency rate or guarantee an official liquidity pool."
      },
      {
        "kind": "paragraph",
        "text": "Under the currently described Marketplace mechanics, Players may be able to sell Cash to other Players for cryptocurrency."
      },
      {
        "kind": "paragraph",
        "text": "Accordingly, Playmafia.io does not represent that Cash is incapable of having real-world economic value."
      },
      {
        "kind": "paragraph",
        "text": "Cash functionality and transferability may change subject to Applicable Law and Official Game Rules."
      }
    ]
  },
  {
    "heading": "21. Player-Owned Banks",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io may permit Players to own Banks that facilitate Cash transfers between Players."
      },
      {
        "kind": "paragraph",
        "text": "Bank owners may configure permitted transfer fees within Smart Contract limits."
      },
      {
        "kind": "paragraph",
        "text": "Fees may be divided between Cash burned or removed from circulation and Cash paid to the Bank owner as income."
      },
      {
        "kind": "paragraph",
        "text": "The exact fee rate, allocation formula, and payment timing are governed by applicable Smart Contracts and published rules."
      },
      {
        "kind": "paragraph",
        "text": "A Player-owned Bank is a gameplay feature and is not represented as a licensed deposit-taking institution or provider of insured deposits."
      },
      {
        "kind": "paragraph",
        "text": "Bank income is not guaranteed."
      }
    ]
  },
  {
    "heading": "22. Roulette, Slots, and Lotteries",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io may include roulette, slot-machine, lottery, and other chance-based features operated through supported systems or Player-owned Virtual Businesses."
      },
      {
        "kind": "paragraph",
        "text": "These features may use Cash as a participation or wagering resource."
      },
      {
        "kind": "paragraph",
        "text": "Their outcomes may depend on chance-based mechanics distinct from deterministic PvP."
      },
      {
        "kind": "paragraph",
        "text": "Because Cash may be transferable and may have real-world economic value, Playmafia.io does not represent that using Cash automatically places these features outside gambling or lottery regulation."
      },
      {
        "kind": "paragraph",
        "text": "Availability may be restricted by jurisdiction, eligibility, licensing requirements, or other legal conditions."
      },
      {
        "kind": "paragraph",
        "text": "Players must not access restricted features where participation would violate Applicable Law."
      }
    ]
  },
  {
    "heading": "23. Virtual Business Profits and Earnings",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Virtual Business income may accrue in Cash or another designated asset."
      },
      {
        "kind": "paragraph",
        "text": "Earnings depend on Smart Contract mechanics, Player activity, transaction volume, operating parameters, and other factors."
      },
      {
        "kind": "paragraph",
        "text": "Revenue and profits are not guaranteed."
      },
      {
        "kind": "paragraph",
        "text": "Players are responsible for claiming or withdrawing earnings under applicable rules."
      },
      {
        "kind": "paragraph",
        "text": "Unclaimed earnings may be affected by ownership transfers, Smart Contract events, or other gameplay consequences."
      }
    ]
  },
  {
    "heading": "24. Marketplace",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io may provide a Marketplace for eligible game assets."
      },
      {
        "kind": "paragraph",
        "text": "Marketplace transactions may involve cryptocurrency payments, including transactions involving Cash, NFTs, Virtual Businesses, or other transferable assets."
      },
      {
        "kind": "paragraph",
        "text": "Prices may be determined by Players."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io does not guarantee buyers, sellers, asset liquidity, minimum resale values, transaction completion, or continued support for particular assets."
      },
      {
        "kind": "paragraph",
        "text": "Marketplace activity may be subject to fees, eligibility conditions, technical limitations, and legal restrictions."
      },
      {
        "kind": "paragraph",
        "text": "The XP Market is a distinct Marketplace feature governed by the additional provisions below.",
        "emphasis": "The XP Market is a distinct Marketplace feature governed by the additional provisions below."
      }
    ]
  },
  {
    "heading": "25. XP Market: Sale and Transfer of Accounts",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io permits eligible Players to list and sell supported Accounts or transferable account-progression rights through the XP Market.",
        "emphasis": "XP Market"
      },
      {
        "kind": "paragraph",
        "text": "An XP Market listing may offer a buyer the ability to acquire accumulated XP, Rank, and other expressly transferable Account attributes recorded or recognized through supported blockchain transactions."
      },
      {
        "kind": "paragraph",
        "text": "The XP Market is intended to allow Players to transfer progression developed through gameplay, including progression earned without purchasing optional Paid Features."
      },
      {
        "kind": "paragraph",
        "text": "An eligible Player may therefore:"
      },
      {
        "kind": "ordered",
        "items": [
          "Begin playing without purchasing premium features.",
          "Earn XP and develop Rank through ordinary gameplay.",
          "List the eligible Account or supported progression rights on the XP Market.",
          "Receive cryptocurrency from a buyer if a valid sale is completed."
        ]
      },
      {
        "kind": "paragraph",
        "text": "XP Market prices may be determined by sellers and buyers."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io does not guarantee that an Account will attract a buyer, sell for a particular amount, or appreciate in value."
      },
      {
        "kind": "paragraph",
        "text": "An XP Market sale does not guarantee that the buyer will earn Bounties, win PvP encounters, or recover the purchase price."
      }
    ]
  },
  {
    "heading": "26. XP Market: Scope of Account Transfers",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "An Account Transfer includes only the rights and attributes expressly supported by the applicable Smart Contracts and Official Game Rules."
      },
      {
        "kind": "paragraph",
        "text": "Depending on the implemented transfer mechanism, these may include:"
      },
      {
        "kind": "unordered",
        "items": [
          "Accumulated XP.",
          "Current Rank.",
          "Recognized progression history.",
          "Eligible Account-related gameplay attributes.",
          "Other expressly designated transferable rights."
        ]
      },
      {
        "kind": "paragraph",
        "text": "An Account Transfer does not automatically include:"
      },
      {
        "kind": "unordered",
        "items": [
          "The seller's Wallet or private keys.",
          "Every asset held in the seller's Wallet.",
          "Unassigned NFTs or cryptocurrency.",
          "Personal information unrelated to the transferable game identity.",
          "Virtual Businesses or other assets not expressly included under the applicable rules.",
          "Future Bounty earnings or guaranteed income."
        ]
      },
      {
        "kind": "paragraph",
        "text": "The precise scope of transferred attributes must be determined by the implemented XP Market mechanics."
      },
      {
        "kind": "paragraph",
        "text": "Buyers should verify what is included before purchasing."
      }
    ]
  },
  {
    "heading": "27. XP Market: Seller Responsibilities",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "A Player listing an Account through the XP Market represents that:"
      },
      {
        "kind": "ordered",
        "items": [
          "They are authorized to transfer the listed Account or progression rights.",
          "The listing accurately describes the supported transferable attributes.",
          "They will not misrepresent XP, Rank, Account Strength, or other material characteristics.",
          "They will not attempt to retain or regain unauthorized control after a completed transfer.",
          "They will not sell progression obtained through prohibited exploits, fraud, or manipulation.",
          "The transaction complies with Applicable Law and Official Game Rules."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Listings involving disputed, compromised, fraudulently obtained, or otherwise ineligible Accounts may be restricted or removed where technically possible and legally permitted."
      }
    ]
  },
  {
    "heading": "28. XP Market: Buyer Responsibilities",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "A Player purchasing an Account through the XP Market acknowledges that:"
      },
      {
        "kind": "ordered",
        "items": [
          "The purchase concerns the supported Account or progression rights, not necessarily the seller's Wallet.",
          "Account Strength, equipment, and gameplay capabilities may differ from Rank.",
          "An acquired Account remains subject to Rank-based PvP restrictions.",
          "The Account may be exposed to PvP, asset-loss, and other gameplay risks.",
          "The purchase does not guarantee cryptocurrency Bounties or financial returns.",
          "Gameplay balancing or technical changes may affect future utility.",
          "The buyer is responsible for reviewing the listing and transfer conditions."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Buyers should not rely on unsupported representations concerning guaranteed earnings, permanent competitive superiority, or future resale value."
      }
    ]
  },
  {
    "heading": "29. XP Market: Settlement, Fees, and Finality",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "XP Market purchases may be settled using supported cryptocurrency assets."
      },
      {
        "kind": "paragraph",
        "text": "Transactions may involve Marketplace fees, Smart Contract fees, and blockchain Gas Fees."
      },
      {
        "kind": "paragraph",
        "text": "Applicable fees and material transaction conditions should be disclosed before purchase."
      },
      {
        "kind": "paragraph",
        "text": "Ownership or control of supported progression rights transfers according to the implemented Smart Contract mechanics."
      },
      {
        "kind": "paragraph",
        "text": "Completed blockchain transactions may be irreversible."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io does not guarantee that a transaction can be reversed following an incorrect purchase, mistaken Wallet selection, or other irreversible error."
      },
      {
        "kind": "paragraph",
        "text": "Mandatory consumer rights remain unaffected."
      }
    ]
  },
  {
    "heading": "30. Direct Player-to-Player Transfers",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Players may transfer eligible assets directly to other Wallets through supported Smart Contracts or blockchain functionality."
      },
      {
        "kind": "paragraph",
        "text": "Such transfers may occur without Marketplace listings."
      },
      {
        "kind": "paragraph",
        "text": "Players may independently negotiate transactions outside Playmafia.io."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io is not automatically a party to, guarantor of, or escrow provider for independent off-platform agreements."
      },
      {
        "kind": "paragraph",
        "text": "Independent payment, delivery, and performance are not guaranteed."
      },
      {
        "kind": "paragraph",
        "text": "Account Transfers outside the XP Market are permitted only where expressly supported by the applicable Game Rules and Smart Contracts."
      },
      {
        "kind": "paragraph",
        "text": "Players must comply with Applicable Law when transferring or selling assets."
      }
    ]
  },
  {
    "heading": "31. NFTs and Transferable Digital Assets",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "NFTs and other digital assets may represent gameplay items, ownership records, access rights, or other functionality."
      },
      {
        "kind": "paragraph",
        "text": "Their utility depends on Smart Contracts, Official Game Rules, and continued support."
      },
      {
        "kind": "paragraph",
        "text": "NFT ownership does not necessarily confer associated intellectual property rights."
      },
      {
        "kind": "paragraph",
        "text": "NFTs may be subject to Full-Loot PvP when assigned to a Character and designated as lootable."
      },
      {
        "kind": "paragraph",
        "text": "An XP Market sale does not automatically include NFTs unless expressly supported by the transfer mechanism."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io does not guarantee NFT market value, liquidity, or future utility."
      }
    ]
  },
  {
    "heading": "32. Game Token",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io may issue or support a Game Token."
      },
      {
        "kind": "paragraph",
        "text": "Token functionality, distribution, transferability, and supported uses are governed by applicable documentation and Smart Contracts."
      },
      {
        "kind": "paragraph",
        "text": "Unless expressly established in a separate binding agreement, a Game Token does not confer equity, dividends, ownership of Playmafia.io, or guaranteed rights to profits."
      },
      {
        "kind": "paragraph",
        "text": "Token value and liquidity are not guaranteed."
      },
      {
        "kind": "paragraph",
        "text": "Token functionality remains subject to Applicable Law."
      }
    ]
  },
  {
    "heading": "33. Rewards, Claims, and Withdrawals",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Eligible Players may receive cryptocurrency or other rewards through Bounties, tournaments, gameplay, promotions, or other supported features."
      },
      {
        "kind": "paragraph",
        "text": "Reward conditions depend on the applicable Game Rules and Smart Contracts."
      },
      {
        "kind": "paragraph",
        "text": "Players are responsible for compatible Wallets and Gas Fees."
      },
      {
        "kind": "paragraph",
        "text": "Network congestion, Smart Contract limitations, legal restrictions, or technical failures may delay or prevent transactions."
      },
      {
        "kind": "paragraph",
        "text": "The fiat-currency value of cryptocurrency rewards is not guaranteed."
      },
      {
        "kind": "paragraph",
        "text": "Completed blockchain transfers may be irreversible."
      }
    ]
  },
  {
    "heading": "34. Paid Randomized Features",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io may offer optional paid features involving randomized outcomes, including loot boxes or similar digital-item allocations."
      },
      {
        "kind": "paragraph",
        "text": "Such features are distinct from deterministic PvP combat."
      },
      {
        "kind": "paragraph",
        "text": "Where required by Applicable Law, relevant probabilities, restrictions, costs, and other material information will be disclosed."
      },
      {
        "kind": "paragraph",
        "text": "Paid randomized features may be restricted or unavailable in certain jurisdictions."
      },
      {
        "kind": "paragraph",
        "text": "Digital rewards are not automatically exempt from gambling or consumer-protection regulation."
      }
    ]
  },
  {
    "heading": "35. Tournaments and Competitive Events",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io may offer tournaments, events, leaderboards, and competitions."
      },
      {
        "kind": "paragraph",
        "text": "Each event may have separate eligibility rules, scoring criteria, prize conditions, deadlines, and restrictions."
      },
      {
        "kind": "paragraph",
        "text": "Events offering valuable prizes may be subject to additional legal, geographic, or verification requirements."
      },
      {
        "kind": "paragraph",
        "text": "Players engaging in manipulation, collusion, exploitation, or other prohibited conduct may be disqualified, subject to Applicable Law."
      },
      {
        "kind": "paragraph",
        "text": "Participation does not guarantee a prize."
      }
    ]
  },
  {
    "heading": "36. Purchases, Payments, and Refunds",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Paid Features and XP Market purchases are optional."
      },
      {
        "kind": "paragraph",
        "text": "Prices, payment assets, and material purchase conditions will be disclosed before purchase."
      },
      {
        "kind": "paragraph",
        "text": "Blockchain transactions may be irreversible."
      },
      {
        "kind": "paragraph",
        "text": "Except where required by Applicable Law or an applicable purchase policy, completed purchases and blockchain transactions may not be refundable."
      },
      {
        "kind": "paragraph",
        "text": "Mandatory consumer rights remain unaffected."
      },
      {
        "kind": "paragraph",
        "text": "Transactions associated with fraud, sanctions, security incidents, or legal violations may be restricted or addressed where technically and legally possible."
      }
    ]
  },
  {
    "heading": "37. Blockchain Networks and Gas Fees",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io may operate on or integrate with:"
      },
      {
        "kind": "unordered",
        "items": [
          "BNB Smart Chain.",
          "PulseChain.",
          "Monad.",
          "Robinhood Chain.",
          "Other supported networks."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Network support may change."
      },
      {
        "kind": "paragraph",
        "text": "Blockchains may experience congestion, outages, forks, reorganizations, transaction failures, or security incidents."
      },
      {
        "kind": "paragraph",
        "text": "Gas Fees are generally charged by the relevant network rather than Playmafia.io."
      },
      {
        "kind": "paragraph",
        "text": "Network fee levels and successful transaction confirmation are not guaranteed."
      }
    ]
  },
  {
    "heading": "38. Smart Contract Risks",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Smart Contracts may contain vulnerabilities, implementation errors, unintended interactions, or other technical risks."
      },
      {
        "kind": "paragraph",
        "text": "Public blockchain transactions may be irreversible."
      },
      {
        "kind": "paragraph",
        "text": "Testing, audits, and security reviews do not guarantee the absence of defects."
      },
      {
        "kind": "paragraph",
        "text": "Where technically available and legally permitted, Playmafia.io may implement updates, migrations, replacement contracts, or emergency controls."
      },
      {
        "kind": "paragraph",
        "text": "Some Smart Contracts may operate independently of the official website."
      },
      {
        "kind": "paragraph",
        "text": "Administrative permissions, if any, depend on the deployed architecture."
      }
    ]
  },
  {
    "heading": "39. Fair Play and Prohibited Conduct",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Players must not:"
      },
      {
        "kind": "ordered",
        "items": [
          "Exploit vulnerabilities or unintended mechanics.",
          "Manipulate Bounty claims or combat outcomes through prohibited means.",
          "Use unauthorized bots, scripts, or automation.",
          "Engage in collusion, fraudulent transfers, or artificial transaction activity.",
          "Use the Platform for money laundering or other unlawful financial activity.",
          "Circumvent legally required geographic or eligibility restrictions.",
          "Interfere with the Platform or other Players.",
          "Impersonate Playmafia.io or another Player.",
          "Engage in unlawful harassment or threats.",
          "Abuse multiple Accounts or Wallets in violation of published rules.",
          "Misrepresent Account progression or ownership in XP Market listings.",
          "Attempt to reclaim an Account after transferring it through an authorized mechanism."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Suspected violations may be investigated and addressed through measures consistent with Applicable Law and technical capabilities."
      }
    ]
  },
  {
    "heading": "40. Game Balancing and Economic Adjustments",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Where permitted by Smart Contracts and Applicable Law, Playmafia.io may modify:"
      },
      {
        "kind": "unordered",
        "items": [
          "Character progression and XP formulas.",
          "Rank eligibility.",
          "Account Strength calculations.",
          "Equipment statistics.",
          "Resource costs.",
          "Bounty allocation formulas.",
          "Virtual Business operating parameters.",
          "Cash issuance or burning.",
          "Marketplace and XP Market functionality.",
          "Reward availability."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Changes may affect asset utility, value, progression, and competitive capabilities."
      },
      {
        "kind": "paragraph",
        "text": "Material changes will be communicated where reasonably practicable and legally required."
      },
      {
        "kind": "paragraph",
        "text": "Purchased gameplay advantages and acquired XP Market Accounts are not guaranteed to retain identical effectiveness or resale value indefinitely."
      },
      {
        "kind": "paragraph",
        "text": "Where Smart Contracts are immutable, certain parameters may be technically unchangeable."
      }
    ]
  },
  {
    "heading": "41. Third-Party Services",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io may rely on third-party Wallet providers, blockchain networks, infrastructure services, marketplaces, analytics providers, and other services."
      },
      {
        "kind": "paragraph",
        "text": "Third-party services may have separate terms and privacy policies."
      },
      {
        "kind": "paragraph",
        "text": "Players are responsible for reviewing applicable third-party terms."
      },
      {
        "kind": "paragraph",
        "text": "Responsibility for independent third-party conduct is limited only to the extent permitted by Applicable Law."
      }
    ]
  },
  {
    "heading": "42. Privacy and Blockchain Transparency",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io may process information necessary to operate, secure, and improve the Platform in accordance with its Privacy Policy and Applicable Law."
      },
      {
        "kind": "paragraph",
        "text": "Blockchain transactions are generally public and may reveal Wallet addresses, transaction histories, asset holdings, and related activity."
      },
      {
        "kind": "paragraph",
        "text": "Blockchain records may be permanent and outside Playmafia.io's ability to delete or modify."
      },
      {
        "kind": "paragraph",
        "text": "Pseudonymous Wallet use does not guarantee anonymity."
      },
      {
        "kind": "paragraph",
        "text": "An XP Market transfer may transfer supported gameplay progression and publicly recorded Account history, but does not automatically authorize disclosure of unrelated personal information."
      },
      {
        "kind": "paragraph",
        "text": "Additional information may be collected or verified where legally required."
      }
    ]
  },
  {
    "heading": "43. Intellectual Property",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Intellectual property rights in the Platform, software, artwork, trademarks, documentation, and other protected materials remain with their respective rights holders."
      },
      {
        "kind": "paragraph",
        "text": "Players receive a limited, revocable, non-exclusive right to use the Platform for permitted purposes."
      },
      {
        "kind": "paragraph",
        "text": "Ownership of an Account, NFT, or transferable progression right does not automatically transfer associated intellectual property rights."
      },
      {
        "kind": "paragraph",
        "text": "Protected materials may not be reproduced, distributed, or commercially exploited without authorization except where permitted by law or an applicable licence."
      }
    ]
  },
  {
    "heading": "44. Player Content",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Players may submit names, messages, descriptions, or other content through the Platform."
      },
      {
        "kind": "paragraph",
        "text": "Players are responsible for ensuring their content is lawful and does not infringe third-party rights."
      },
      {
        "kind": "paragraph",
        "text": "To the extent necessary to operate and display the Platform, Players grant Playmafia.io a non-exclusive licence to host, display, process, and distribute submitted content through the Game."
      },
      {
        "kind": "paragraph",
        "text": "Content violating these Terms or Applicable Law may be moderated or removed."
      }
    ]
  },
  {
    "heading": "45. Financial and Economic Risks",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Players acknowledge risks including:"
      },
      {
        "kind": "ordered",
        "items": [
          "Cryptocurrency volatility.",
          "Loss of Gas Fees.",
          "Loss of purchased gameplay benefits.",
          "Full-Loot PvP transfers.",
          "Loss of Virtual Business ownership.",
          "Changes in Cash demand or transferability.",
          "Illiquid Marketplace listings.",
          "Failure to sell an XP Market Account.",
          "Loss of value in accumulated XP or Rank.",
          "Smart Contract vulnerabilities.",
          "Gameplay balancing changes.",
          "Regulatory restrictions.",
          "Fraud or nonperformance by other Players.",
          "Irreversible blockchain transactions."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Playing Playmafia.io is not a guaranteed method of earning money.",
        "emphasis": "Playing Playmafia.io is not a guaranteed method of earning money."
      },
      {
        "kind": "paragraph",
        "text": "Although Players may be able to sell freely earned progression through the XP Market, Playmafia.io does not guarantee that gameplay time, XP, Rank, or Account Strength will produce any particular financial return."
      },
      {
        "kind": "paragraph",
        "text": "Paid progression, equipment, and Account purchases are gameplay expenditures, not promises of investment returns."
      },
      {
        "kind": "paragraph",
        "text": "Ordinary gameplay information does not constitute individualized financial, investment, tax, or legal advice."
      }
    ]
  },
  {
    "heading": "46. Taxes",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Players are responsible for determining and satisfying applicable tax obligations arising from:"
      },
      {
        "kind": "unordered",
        "items": [
          "Cryptocurrency Bounties.",
          "Gameplay rewards.",
          "NFT and token transactions.",
          "Virtual Business income.",
          "Marketplace sales.",
          "XP Market Account sales.",
          "Other taxable events."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Tax treatment varies by jurisdiction and individual circumstances."
      },
      {
        "kind": "paragraph",
        "text": "Information may be collected, amounts withheld, or transactions reported where legally required."
      },
      {
        "kind": "paragraph",
        "text": "Players should seek qualified tax advice where appropriate."
      }
    ]
  },
  {
    "heading": "47. Regulatory Compliance and Feature Classification",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Different Playmafia.io features may be subject to different legal classifications."
      },
      {
        "kind": "paragraph",
        "text": "Deterministic PvP Bounties, chance-based Virtual Businesses, paid randomized rewards, Marketplace activity, XP Market sales, and token functionality must not be assumed to receive identical regulatory treatment."
      },
      {
        "kind": "paragraph",
        "text": "Playmafia.io intends its PvP Bounty system to operate through competitive gameplay with a free participation route and deterministic combat mechanics."
      },
      {
        "kind": "paragraph",
        "text": "That intention does not guarantee exemption from gambling, prize-competition, consumer-protection, financial-services, or other regulation."
      },
      {
        "kind": "paragraph",
        "text": "The ability to sell XP, Rank, or Accounts for cryptocurrency may give earned progression real-world economic value."
      },
      {
        "kind": "paragraph",
        "text": "Similarly, the use of Cash does not automatically place roulette, slots, lotteries, or other randomized features outside gambling regulation."
      },
      {
        "kind": "paragraph",
        "text": "Compliance controls, participation restrictions, verification requirements, or feature changes may be introduced where legally necessary."
      },
      {
        "kind": "paragraph",
        "text": "Players must not participate in features where doing so would violate Applicable Law."
      }
    ]
  },
  {
    "heading": "48. Availability, Maintenance, and Shutdown",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io does not guarantee uninterrupted or perpetual operation."
      },
      {
        "kind": "paragraph",
        "text": "Features may become unavailable due to maintenance, technical failures, cybersecurity incidents, blockchain events, commercial decisions, or legal requirements."
      },
      {
        "kind": "paragraph",
        "text": "Services may be suspended, discontinued, or shut down subject to Applicable Law and binding obligations."
      },
      {
        "kind": "paragraph",
        "text": "Appropriate notice will be provided where reasonably practicable and legally required."
      },
      {
        "kind": "paragraph",
        "text": "Certain blockchain assets or Smart Contracts may remain accessible independently of the official website, but their continued utility is not guaranteed."
      }
    ]
  },
  {
    "heading": "49. Suspension and Termination",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Access to Playmafia.io may be suspended or restricted for violations of these Terms, fraud, exploitation, security threats, legal requirements, sanctions concerns, or other legitimate grounds."
      },
      {
        "kind": "paragraph",
        "text": "Where technically possible and appropriate, notice or an opportunity to appeal may be provided."
      },
      {
        "kind": "paragraph",
        "text": "Termination of Platform access does not necessarily reverse blockchain transactions or eliminate assets held independently in a Player's Wallet."
      },
      {
        "kind": "paragraph",
        "text": "Valid Smart Contract transfers may be irreversible."
      }
    ]
  },
  {
    "heading": "50. Disclaimers and Warranties",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "To the maximum extent permitted by Applicable Law, Playmafia.io is provided on an \"as available\" and \"as is\" basis."
      },
      {
        "kind": "paragraph",
        "text": "No guarantee is made regarding:"
      },
      {
        "kind": "unordered",
        "items": [
          "Continuous availability.",
          "Error-free software.",
          "Uninterrupted blockchain access.",
          "Particular gameplay results.",
          "Particular Bounty amounts.",
          "Successful Marketplace or XP Market sales.",
          "Virtual Business profitability.",
          "Appreciation or stability of digital assets.",
          "Future value of XP, Rank, or Accounts.",
          "Compatibility with every Wallet or device."
        ]
      },
      {
        "kind": "paragraph",
        "text": "Mandatory warranties and consumer rights remain unaffected."
      }
    ]
  },
  {
    "heading": "51. Limitation of Liability",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "To the maximum extent permitted by Applicable Law, the operator responsible for Playmafia.io is not liable for indirect, incidental, special, or consequential losses arising from use of the Platform, including lost opportunities or anticipated profits, where such exclusions are enforceable."
      },
      {
        "kind": "paragraph",
        "text": "For claims subject to a lawful contractual liability cap, aggregate liability shall not exceed the greater of:"
      },
      {
        "kind": "ordered",
        "items": [
          "Direct fees paid by the affected Player through Playmafia.io during the 12 months preceding the event giving rise to the claim; or",
          "USD 100."
        ]
      },
      {
        "kind": "paragraph",
        "text": "This cap does not apply where prohibited by Applicable Law."
      },
      {
        "kind": "paragraph",
        "text": "Nothing excludes or limits liability for fraud, intentional misconduct, or other liability that cannot lawfully be excluded or limited."
      },
      {
        "kind": "paragraph",
        "text": "Mandatory consumer rights remain unaffected."
      }
    ]
  },
  {
    "heading": "52. Indemnification",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "To the extent permitted by Applicable Law, Players agree to indemnify the operator responsible for Playmafia.io against third-party claims, losses, and reasonable expenses arising from unlawful conduct, fraud, infringement of third-party rights, or material violations of these Terms."
      },
      {
        "kind": "paragraph",
        "text": "This provision does not require Players to indemnify another party for that party's own unlawful conduct or liabilities that cannot legally be transferred to consumers."
      }
    ]
  },
  {
    "heading": "53. Force Majeure",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Playmafia.io is not responsible for failures or delays caused by events beyond reasonable control to the extent permitted by Applicable Law."
      },
      {
        "kind": "paragraph",
        "text": "Such events may include natural disasters, war, civil unrest, widespread internet failures, blockchain disruptions, infrastructure outages, governmental actions, or other extraordinary events."
      },
      {
        "kind": "paragraph",
        "text": "Reasonable mitigation measures will be taken where practicable."
      }
    ]
  },
  {
    "heading": "54. Changes to These Terms",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "These Terms may be updated to reflect changes in law, functionality, security, operations, or business requirements."
      },
      {
        "kind": "paragraph",
        "text": "Material changes will be communicated through appropriate notices where legally required."
      },
      {
        "kind": "paragraph",
        "text": "Changes take effect on the stated effective date."
      },
      {
        "kind": "paragraph",
        "text": "Additional consent will be obtained where Applicable Law requires it."
      },
      {
        "kind": "paragraph",
        "text": "Continued use after a validly implemented change may constitute acceptance where legally permitted."
      }
    ]
  },
  {
    "heading": "55. Complaints and Dispute Resolution",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Players may submit complaints to:"
      },
      {
        "kind": "paragraph",
        "text": "info@playmafia.io",
        "emphasis": "info@playmafia.io"
      },
      {
        "kind": "paragraph",
        "text": "Relevant transaction hashes, Wallet addresses, screenshots, or other information may be requested to investigate complaints."
      },
      {
        "kind": "paragraph",
        "text": "Players must never disclose private keys or seed phrases."
      },
      {
        "kind": "paragraph",
        "text": "Complaints will be handled in accordance with Applicable Law and applicable published procedures."
      },
      {
        "kind": "paragraph",
        "text": "Nothing prevents Players from exercising mandatory rights before competent courts, consumer authorities, or other legally authorized bodies."
      }
    ]
  },
  {
    "heading": "56. Governing Law and Jurisdiction",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "These Terms are subject to Applicable Law, including mandatory consumer-protection rules and other non-waivable legal requirements."
      },
      {
        "kind": "paragraph",
        "text": "Any dispute-resolution or jurisdictional arrangement separately and validly disclosed to a Player applies only to the extent permitted by Applicable Law."
      },
      {
        "kind": "paragraph",
        "text": "Nothing deprives a Player of mandatory rights or remedies available under applicable legislation."
      }
    ]
  },
  {
    "heading": "57. Severability",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "If any provision is found invalid or unenforceable, the remaining provisions remain effective to the extent permitted by Applicable Law."
      },
      {
        "kind": "paragraph",
        "text": "An invalid provision will be interpreted or limited only to the extent legally permissible."
      }
    ]
  },
  {
    "heading": "58. No Waiver",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "A failure or delay in enforcing a provision does not constitute a waiver of the right to enforce it later."
      },
      {
        "kind": "paragraph",
        "text": "Any waiver must satisfy applicable legal requirements."
      }
    ]
  },
  {
    "heading": "59. Assignment",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Rights and obligations relating to Playmafia.io may be assigned or transferred in connection with a lawful merger, acquisition, restructuring, or transfer of the Platform, subject to Applicable Law."
      },
      {
        "kind": "paragraph",
        "text": "Players may not assign contractual obligations except where permitted by law or expressly authorized."
      },
      {
        "kind": "paragraph",
        "text": "This provision does not prevent otherwise permitted blockchain transfers of digital assets or authorized XP Market Account Transfers."
      }
    ]
  },
  {
    "heading": "60. Entire Agreement and Order of Precedence",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "These Terms, the Privacy Policy, and applicable Official Game Rules govern use of Playmafia.io, together with any validly accepted feature-specific terms."
      },
      {
        "kind": "paragraph",
        "text": "Mandatory law prevails in the event of conflict."
      },
      {
        "kind": "paragraph",
        "text": "Applicable Smart Contracts determine the technical execution of on-chain transactions, but Smart Contract code does not automatically eliminate contractual obligations or mandatory legal rights."
      },
      {
        "kind": "paragraph",
        "text": "Material conflicts affecting Player rights will be addressed in accordance with Applicable Law."
      }
    ]
  },
  {
    "heading": "61. Language",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "These Terms may be provided in multiple languages."
      },
      {
        "kind": "paragraph",
        "text": "The controlling language is English except where Applicable Law requires otherwise."
      },
      {
        "kind": "paragraph",
        "text": "Translations are provided for convenience unless expressly designated as authoritative."
      }
    ]
  },
  {
    "heading": "62. Acknowledgment of Material Gameplay Risks",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "By participating in Playmafia.io, you acknowledge that:"
      },
      {
        "kind": "ordered",
        "items": [
          "Paid progression and power advantages may improve competitive capabilities but do not guarantee Bounty earnings.",
          "PvP combat is designed to resolve deterministically without randomized combat success rolls.",
          "Rank-based restrictions determine eligible PvP opponents.",
          "Cryptocurrency Bounties may be claimed without purchasing optional Paid Features, subject to Game Rules and Gas Fees.",
          "Cryptocurrency Bounties may have real-world value.",
          "Bounty funding may derive partly from Paid Feature purchases.",
          "Full-Loot PvP may transfer eligible Character-assigned assets.",
          "Virtual Business ownership may be lost through qualifying PvP.",
          "Profits validly withdrawn before a Virtual Business ownership transfer remain with the previous owner.",
          "Cash may be earned through gameplay and may be transferable or sold under supported Marketplace mechanics.",
          "XP and Rank may be earned through free gameplay.",
          "Eligible Accounts or progression rights may be sold for cryptocurrency through the XP Market.",
          "An XP Market transfer does not automatically transfer the seller's Wallet or unrelated assets.",
          "XP Market sales are not guaranteed.",
          "Purchased Accounts remain subject to gameplay, balancing, and PvP risks.",
          "Chance-based features may have different legal classifications from deterministic PvP.",
          "Blockchain activity involves technical, financial, and legal risks.",
          "Gameplay does not guarantee profits or asset appreciation.",
          "Features may be modified, restricted, or discontinued where permitted or required by Applicable Law."
        ]
      }
    ]
  }
];
