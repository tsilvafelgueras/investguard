import type { InvestmentObjective, TimeHorizon } from './userProfile';

export type AssetType =
  | 'money_market'
  | 'caucion'
  | 'dolar_mep'
  | 'cedear'
  | 'local_stock'
  | 'bond'
  | 'fci'
  | 'crypto'
  | 'etf';

export type Currency = 'ARS' | 'USD' | 'BTC' | 'ETH' | 'mixed';

export type Liquidity = 'high' | 'medium' | 'low';

export type Complexity = 'low' | 'medium' | 'high';

export type Sentiment = 'positive' | 'neutral' | 'negative' | 'mixed';

export type MediaExposure = 'low' | 'medium' | 'high' | 'very_high';

export interface Asset {
  ticker: string;
  name: string;
  assetType: AssetType;
  currency: Currency;
  recentReturn7d: number;
  recentReturn30d: number;
  volatility: number;
  liquidity: Liquidity;
  complexity: Complexity;
  expectedTimeHorizon: TimeHorizon[];
  currencyRisk: number;
  macroRisk: number;
  sampleNews: string[];
  sentiment: Sentiment;
  mediaExposure: MediaExposure;
  description: string;
  suitableFor: InvestmentObjective[];
  notSuitableFor: InvestmentObjective[];
  currentPrice?: number;
  priceUnit?: string;
}

export interface DollarQuotes {
  oficial: number;
  blue: number;
  mep: number;
  ccl: number;
  crypto: number;
  tarjeta: number;
  lastUpdated: string;
  source: string;
}

export interface MarketContextData {
  dollarQuotes: DollarQuotes;
  inflationMonthly: number;
  inflationYearly: number;
  referenceRate: number;
  assets: Asset[];
  lastUpdated: string;
}

export interface NewsItem {
  title: string;
  summary: string;
  source: string;
  url?: string;
  publishedAt: string;
  sentiment: Sentiment;
  tags: string[];
}

export const ASSET_TYPE_LABELS: Record<AssetType, string> = {
  money_market: 'Money Market',
  caucion: 'Caución',
  dolar_mep: 'Dólar MEP',
  cedear: 'CEDEAR',
  local_stock: 'Acción Local',
  bond: 'Bono',
  fci: 'Fondo Común de Inversión',
  crypto: 'Criptoactivo',
  etf: 'ETF Internacional',
};
