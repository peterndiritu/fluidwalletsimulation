
import { Token, Transaction } from './types';

export const INITIAL_TOKENS: Token[] = [
  { id: 'flui', name: 'Fluid', symbol: 'FLUID', balance: 1250, price: 12.45, change24h: 12.5, icon: 'fluid-logo' },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', balance: 4.25, price: 2450.42, change24h: 3.2, icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png' },
  { id: 'usdc', name: 'USD Coin', symbol: 'USDC', balance: 12500.00, price: 1.00, change24h: 0.0, icon: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png' },
  { id: 'sol', name: 'Solana', symbol: 'SOL', balance: 45.2, price: 102.15, change24h: -1.5, icon: 'https://cryptologos.cc/logos/solana-sol-logo.png' },
];

export const MOCK_HISTORY: Transaction[] = [
  { id: '1', type: 'receive', asset: 'FLUID', amount: 150, status: 'confirmed', date: '2023-10-24 14:20' },
  { id: '2', type: 'swap', asset: 'USDC to FLUID', amount: 500, status: 'confirmed', date: '2023-10-23 09:15' },
  { id: '3', type: 'send', asset: 'SOL', amount: 10, status: 'confirmed', date: '2023-10-22 18:45' },
];
