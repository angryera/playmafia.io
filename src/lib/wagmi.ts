import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { bsc, pulsechain } from 'wagmi/chains'

export const config = getDefaultConfig({
  appName: 'PlayMafia.io',
  projectId: import.meta.env.VITE_WALLET_CONNECT_PROJECT_ID || 'your-project-id',
  chains: [bsc, pulsechain],
  ssr: false,
})
