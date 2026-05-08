import { NextResponse } from 'next/server';
import type { UserProfile, InvestmentIdea } from '@/types/userProfile';
import { getMarketData } from '@/lib/data/getMarketData';
import { getNewsData } from '@/lib/data/getNewsData';
import { getAssetInfo } from '@/lib/data/getAssetInfo';
import { generateInvestmentRecommendation } from '@/lib/recommendation/generateInvestmentRecommendation';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { profile, idea } = body as { profile: UserProfile; idea: InvestmentIdea };

    if (!profile || !idea) {
      return NextResponse.json({ error: 'Missing profile or idea' }, { status: 400 });
    }

    const [marketData, news] = await Promise.all([
      getMarketData(),
      getNewsData(idea.mode === 'evaluate' ? (idea.assetName ?? idea.ticker) : undefined),
    ]);

    let asset = undefined;
    if (idea.mode === 'evaluate' && (idea.ticker || idea.assetName)) {
      const query = idea.ticker ?? idea.assetName ?? '';
      asset = (await getAssetInfo(query)) ?? undefined;
    }

    const recommendation = await generateInvestmentRecommendation(
      profile,
      idea,
      marketData,
      news,
      asset
    );

    return NextResponse.json(recommendation);
  } catch (error) {
    console.error('[analyze] Error:', error);
    return NextResponse.json(
      { error: 'Error al procesar el análisis. Intentá de nuevo.' },
      { status: 500 }
    );
  }
}
