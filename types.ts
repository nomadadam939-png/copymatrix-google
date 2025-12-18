
export enum AppTheme {
  LIGHT = 'light',
  DARK = 'dark'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'free' | 'pro' | 'partner';
  role: 'trader' | 'provider';
  licenseKey: string;
  expiryDate?: string;
}

export interface Channel {
  id: string;
  name: string;
  username: string;
  status: 'active' | 'paused';
  performance?: number;
  isPrivate: boolean;
  contactLink?: string;
}

export interface ParsedSignal {
  action: 'BUY' | 'SELL' | 'UNKNOWN';
  symbol: string;
  entry: number[];
  sl: number;
  tp: number[];
  confidence: number;
}

export type SignalSourceType = 'Telegram' | 'MetaTrader' | 'cTrader';
export type AdmissionType = 'Subscription' | 'IB' | 'PerformanceFee';

export interface SignalProvider {
  id: string;
  name: string;
  rating: number;
  sources: SignalSourceType[];
  admission: AdmissionType[];
  admissionDetails: {
    price?: number; // For subscription
    feePercent?: number; // For performance fee
    minDeposit?: number; // For performance fee custody or IB
    brokerName?: string; // For IB
  };
  performance: {
    monthlyReturn: number;
    totalProfit: number;
    winRate: number;
  };
  languages: string[];
}
