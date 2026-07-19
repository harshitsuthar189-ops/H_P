export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  category: 'development' | 'trading-app' | 'landing-page';
  tech: string[];
  image: string;
  isFeatured?: boolean;
}

export interface Skill {
  name: string;
  category: 'development' | 'trading' | 'design';
  proficiency: number; // 0-100
  iconName: string;
}

export interface MarketTicker {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  history: number[]; // For mini sparkline
  category: 'crypto' | 'stocks' | 'forex';
}

export interface Trade {
  id: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  entryPrice: number;
  currentPrice: number;
  amount: number;
  pnl: number;
  pnlPercent: number;
  timestamp: string;
}
