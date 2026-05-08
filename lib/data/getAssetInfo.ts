import type { Asset } from '@/types/marketData';
import { findAssetByTicker } from './mockAssets';

export async function getAssetInfo(query: string): Promise<Asset | null> {
  const mockMatch = findAssetByTicker(query);
  if (mockMatch) return mockMatch;

  const apiKey = process.env.ALPHA_VANTAGE_API_KEY;
  if (!apiKey) return null;

  try {
    const ticker = query.toUpperCase().trim();
    const url = `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${ticker}&apikey=${apiKey}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error('Alpha Vantage error');

    const data = await res.json();
    if (!data.Symbol) return null;

    const asset: Asset = {
      ticker: data.Symbol,
      name: data.Name ?? data.Symbol,
      assetType: 'etf',
      currency: 'USD',
      recentReturn7d: 0,
      recentReturn30d: 0,
      volatility: 50,
      liquidity: 'high',
      complexity: 'medium',
      expectedTimeHorizon: ['1to3y', 'gt3y'],
      currencyRisk: 20,
      macroRisk: 40,
      sampleNews: [],
      sentiment: 'neutral',
      mediaExposure: 'medium',
      description: data.Description ?? `Activo ${ticker} obtenido de Alpha Vantage.`,
      suitableFor: ['long_term'],
      notSuitableFor: ['emergency_fund', 'save'],
    };

    return asset;
  } catch {
    return null;
  }
}
