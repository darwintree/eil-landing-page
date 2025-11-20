import { Lock, ShieldCheck, Zap, Layers, Network, LayoutGrid, Terminal, ArrowRightLeft } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Vision', href: '#vision' },
  { name: 'Architecture', href: '#architecture' },
  { name: 'Comparison', href: '#comparison' },
  { name: 'Use Cases', href: '#use-cases' },
];

export const HERO_CONTENT = {
  badge: 'New Standard',
  title: 'Trust Minimized Cross-L2 Interop',
  subtitle: 'The UX of a single chain. The security of Ethereum. EIL unifies the fragmented L2 ecosystem without adding new trust assumptions.',
};

export const CORE_VALUES = [
  {
    title: 'Seamless UX',
    description: 'Sign once for cross-chain actions. Wallets figure out the complexity. No more manual bridging.',
    icon: LayoutGrid,
    color: 'text-blue-400',
  },
  {
    title: 'Censorship Resistance',
    description: 'No trusted intermediaries or "enshrined" actors. Transact directly via P2P mempools.',
    icon: ShieldCheck,
    color: 'text-green-400',
  },
  {
    title: 'Low Latency',
    description: 'Atomic swaps enable speeds as fast as the underlying L2s (approx. 2 seconds).',
    icon: Zap,
    color: 'text-yellow-400',
  },
  {
    title: 'Privacy First',
    description: 'No centralized servers logging IPs. Users maintain plausible deniability.',
    icon: Lock,
    color: 'text-purple-400',
  },
];

export const TRILEMMA_DATA = [
  {
    mode: 'Intents (Public Mempool)',
    privacy: 'Low',
    safety: 'Low',
    ux: 'High',
    desc: 'Reveals intent to frontrunners. Susceptible to MEV exploits.',
  },
  {
    mode: 'Off-chain Solvers',
    privacy: 'Low',
    safety: 'High',
    ux: 'High',
    desc: 'Relies on centralized solvers who know your IP and intent.',
  },
  {
    mode: 'Split Transactions',
    privacy: 'High',
    safety: 'High',
    ux: 'Low',
    desc: 'Requires multiple signatures and manual waiting. Terrible UX.',
  },
  {
    mode: 'EIL Protocol',
    privacy: 'High',
    safety: 'High',
    ux: 'High',
    desc: 'Solves the trilemma by putting the user in control via Account Abstraction.',
    highlight: true,
  },
];

export const USE_CASES = [
  {
    title: 'Seamless Transfers',
    desc: 'Alice sends USDC from Arbitrum to Bob on Base. Wallet handles the hop automatically.',
    from: 'Arbitrum',
    to: 'Base',
    action: 'Transfer',
  },
  {
    title: 'Multichain Minting',
    desc: 'Alice wants to mint on Linea but has ETH on Scroll & Arb. One click aggregates funds and mints.',
    from: 'Scroll + Arb',
    to: 'Linea',
    action: 'Smart Contract Call',
  },
  {
    title: 'Cross-chain Swaps',
    desc: 'Swap USDC on Arbitrum for a token on Taiko. Instant execution via atomic swaps.',
    from: 'Arbitrum',
    to: 'Taiko',
    action: 'DEX Swap',
  },
];