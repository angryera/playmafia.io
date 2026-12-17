import { CDN_BASE_URL } from "../configs/Link";

// CDN base URL
const SLIDE_IMAGE_LINK = `${CDN_BASE_URL}/carousel` as const;

// Carousel slides data
export const SLIDES_DATA = [
  {
    id: 1,
    title: "Become the master of smuggling",
    subtitle:
      "Dominate the smuggling routes. Make trade deals across continents & withdraw your profits!",
    buttonText: "Trade & Earn now!",
    buttonColor: "red" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/narc.png`,
  },
  {
    id: 2,
    title: "Become a casino owner",
    subtitle:
      "Own Roulettes, Slotmachines or Jackpot wheels. Grow into a Casino mogul and take home all the profits",
    buttonText: "Spin the wheel!",
    buttonColor: "orange" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/roulette.jpg`,
  },
  {
    id: 3,
    title: "Join a crime family & control the underworld",
    subtitle:
      "Find a family that wants to protect you. What can you bring to the table? Why should they make you a made man!",
    buttonText: "Find your family",
    buttonColor: "blue" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/family.jpg`,
  },
  {
    id: 4,
    title: "Travel the world, Where will you reign?",
    subtitle:
      "More than 11 destinations across 3 continents! Take your part of the metaverse",
    buttonText: "Travel the metaverse",
    buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/travel1.jpg`,
  },
  {
    id: 5,
    title: "Travel across 3 continents",
    subtitle:
      "More than 11 destinations across 3 continents! Take your part of the metaverse",
    buttonText: "Explore now!",
    buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/travel2.jpg`,
  },
  {
    id: 6,
    title: "Settle in & Build your Metaverse empire",
    subtitle:
      "Develop your buildings and businesses to become a powerhouse in the underworld",
    buttonText: "Build now!",
    buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/house.png`,
  },
  {
    id: 7,
    title: "Keep your friends close & your enemies closer",
    subtitle:
      "Make sure to have a family to protect you, otherwise you might be inviting to the next funeral",
    buttonText: "Find your home",
    buttonColor: "purple" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/funeral.png`,
  },
  {
    id: 8,
    title: "Plan, execute & Kill - Strategy is everything",
    subtitle:
      "Move through the game with caution. You might make enemies at every turn. Be ruthless, be a mobster!",
    buttonText: "Start killing now!",
    buttonColor: "red" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/planning.jpg`,
  },
  {
    id: 9,
    title: "Monthly payouts to top ranked players",
    subtitle:
      "Only the top ranked players receives a monthly payout from the vault! Don't miss out",
    buttonText: "Earn your payout",
    buttonColor: "blue" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/vault.jpg`,
  },
  {
    id: 10,
    title: "Rob other players & Withdraw crypto",
    subtitle:
      "Rob the protocol or rob other players. If you are successful you can run away with your rewards!",
    buttonText: "Take your chance!",
    buttonColor: "red" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/rob.jpg`,
  },
  {
    id: 11,
    title: "Watch out! or you will end up in jail",
    subtitle:
      "Watch out, the police might catch you, and you will end up serving your time in jail",
    buttonText: "Avoid getting caught!",
    buttonColor: "red" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/jail.png`,
  },
  {
    id: 12,
    title: "Team up with your friends. Win together!",
    subtitle:
      "Having friends is important. Don't wander into the world of mobsters alone!",
    buttonText: "Team up now!",
    buttonColor: "gray" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/friends.jpg`,
  },
  {
    id: 13,
    title: "Take your enemies assets! Cash out in crypto",
    subtitle:
      "Steal your enemies assets and run away with all the money! Real mobsters don't get caught",
    buttonText: "Become a mobster!",
    buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/steal.jpg`,
  },
  {
    id: 14,
    title: "Start your journey! A family awaits you.",
    subtitle:
      "Go on journey of a lifetime. Meet new friends, raid your enemies together and build your reputation!",
    buttonText: "Get started now!",
    buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/journey.png`,
  },
  {
    id: 15,
    title: "Join 5,000+ players - Daily missions to complete",
    subtitle:
      "Everyone has a humble beginning. Build your way up and claim what is yours!",
    buttonText: "Start earning now!",
    buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/beginning.jpg`,
  },
  {
    id: 16,
    title: "Build up your arsenal - Guns, armor and transport!",
    subtitle:
      "Having weapons, armor and transports can make the difference going into a battle! Start equipping now!",
    buttonText: "Setup your equipment",
    buttonColor: "orange" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/arsenal.jpg`,
  },
  {
    id: 17,
    title: "$500,000+ in the vault - Earn your part!",
    subtitle: "Being a successful mobster comes with money & glory",
    buttonText: "Earn now!",
    buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/vault2.jpg`,
  },
  {
    id: 18,
    title: "Protect your family, at all cost!",
    subtitle:
      "Your family is the most valuable. Fight alongside your fellow mobsters and protect what is yours!",
    buttonText: "Start your journey",
    buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/fire.png`,
  },
  {
    id: 19,
    title: "Make partnerships & strike new deals!",
    subtitle:
      "Communication is key! Make deals, partnerships and more to sustain your dominant position",
    buttonText: "Become a mobster",
    buttonColor: "green" as keyof typeof BUTTON_GRADIENTS,
    image: `${SLIDE_IMAGE_LINK}/deals.jpg`,
  },
] as const;

// Button gradient color mappings with tailored colors
export const BUTTON_GRADIENTS = {
  red: "bg-gradient-to-b from-rose-600 hover:from-rose-700 to-red-800 hover:to-red-900",
  orange:
    "bg-gradient-to-b from-amber-500 hover:from-amber-600 to-orange-700 hover:to-orange-800",
  blue: "bg-gradient-to-b from-slate-600 hover:from-slate-700 to-blue-800 hover:to-blue-900",
  green:
    "bg-gradient-to-b from-emerald-600 hover:from-emerald-700 to-green-800 hover:to-green-900",
  purple:
    "bg-gradient-to-b from-violet-600 hover:from-violet-700 to-purple-800 hover:to-purple-900",
  gray: "bg-gradient-to-b from-zinc-600 hover:from-zinc-700 to-gray-800 hover:to-gray-900",
} as const;
