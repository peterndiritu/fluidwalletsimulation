
export interface Token {
  id: string;
  name: string;
  symbol: string;
  balance: number;
  price: number;
  change24h: number;
  icon: string;
}

export interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'swap';
  asset: string;
  amount: number;
  status: 'confirmed' | 'pending' | 'failed';
  date: string;
}

export type NavTab = 'wallet' | 'dex' | 'card' | 'dapps' | 'fiat' | 'settings';
