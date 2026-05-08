import type { MarketContextData } from '@/types/marketData';
import { getDollarData } from './getDollarData';
import { MOCK_ASSETS } from './mockAssets';

export async function getMarketData(): Promise<MarketContextData> {
  const dollarQuotes = await getDollarData();

  return {
    dollarQuotes,
    inflationMonthly: 3.2,
    inflationYearly: 84.5,
    referenceRate: 40.0,
    assets: MOCK_ASSETS,
    lastUpdated: new Date().toISOString(),
  };
}
