import { WalletOption } from '../types';

export const walletOptions: WalletOption[] = [
  {
    id: 'metamask',
    name: 'MetaMask',
    icon: '🦊',
    description: 'Connect using browser extension',
    installed: typeof window !== 'undefined' && !!(window as any).ethereum?.isMetaMask,
    downloadUrl: 'https://metamask.io/download.html'
  },
  {
    id: 'phantom',
    name: 'Phantom',
    icon: '👻',
    description: 'Connect using Phantom wallet',
    installed: typeof window !== 'undefined' && !!(window as any).solana?.isPhantom,
    downloadUrl: 'https://phantom.app/'
  },
  {
    id: 'backpack',
    name: 'Backpack',
    icon: '🎒',
    description: 'Connect using Backpack wallet',
    installed: typeof window !== 'undefined' && !!(window as any).backpack,
    downloadUrl: 'https://www.backpack.app/'
}
];