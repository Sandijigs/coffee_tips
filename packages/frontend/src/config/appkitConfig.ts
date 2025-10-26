import { createAppKit } from '@reown/appkit/react'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { NETWORKS } from './contracts'

// Get project ID from environment or use a placeholder
const projectId = import.meta.env.VITE_REOWN_PROJECT_ID || 'YOUR_PROJECT_ID'

// Create metadata
const metadata = {
  name: 'CoffeeTips',
  description: 'Onchain Coffee Tips - Support creators with crypto tips',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://coffeetips.app',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
}

// Configure chains
const chains = [
  {
    chainId: NETWORKS.baseSepolia.id,
    name: NETWORKS.baseSepolia.name,
    currency: NETWORKS.baseSepolia.nativeCurrency.symbol,
    explorerUrl: NETWORKS.baseSepolia.blockExplorer,
    rpcUrl: NETWORKS.baseSepolia.rpcUrl
  },
  {
    chainId: NETWORKS.base.id,
    name: NETWORKS.base.name,
    currency: NETWORKS.base.nativeCurrency.symbol,
    explorerUrl: NETWORKS.base.blockExplorer,
    rpcUrl: NETWORKS.base.rpcUrl
  }
]

// Create AppKit instance
export const appKit = createAppKit({
  adapters: [new EthersAdapter()],
  metadata,
  chains,
  projectId,
  features: {
    analytics: true,
  },
  themeMode: 'light',
  themeVariables: {
    '--w3m-accent': '#ba6f4a',
    '--w3m-border-radius-master': '8px',
  }
})

export { projectId }
