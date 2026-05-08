import type { UserProfile, InvestmentIdea } from '@/types/userProfile';
import type { MarketContextData, NewsItem, Asset } from '@/types/marketData';
import type { InvestmentRecommendation, ConsultedSource } from '@/types/recommendation';
import { calculateRiskScore } from '@/lib/scoring/calculateRiskScore';
import { calculateGoalFitScore } from '@/lib/scoring/calculateGoalFitScore';
import { calculateMarketTimingScore } from '@/lib/scoring/calculateMarketTimingScore';
import { calculateRecommendationScore } from '@/lib/scoring/calculateRecommendationScore';
import { calculatePortfolioSuggestion } from '@/lib/scoring/calculatePortfolioSuggestion';
import { generateWarnings } from '@/lib/explanation/generateWarnings';
import { generateReasoning } from '@/lib/explanation/generateReasoning';
import { generateActionPlan } from '@/lib/explanation/generateActionPlan';
import { generateStrategySummary } from './generateStrategySummary';
import { compareInvestmentAlternatives } from './compareInvestmentAlternatives';

export async function generateInvestmentRecommendation(
  profile: UserProfile,
  idea: InvestmentIdea,
  marketData: MarketContextData,
  news: NewsItem[],
  asset?: Asset
): Promise<InvestmentRecommendation> {
  const riskScore = calculateRiskScore(profile, asset);
  const goalFitScore = asset
    ? calculateGoalFitScore(profile, asset)
    : { score: 50, label: 'Estrategia general', details: {} };

  const marketNoiseScore = asset
    ? calculateMarketTimingScore(asset, idea)
    : { score: 15, label: 'Presión externa baja', details: {} };

  const { verdict, overallScore, riskLevel, goalAlignment } = calculateRecommendationScore(
    riskScore,
    goalFitScore,
    marketNoiseScore,
    profile
  );

  const strategySummary = calculatePortfolioSuggestion(profile);
  const warnings = generateWarnings(profile, idea, asset);
  const reasoning = generateReasoning(profile, verdict, riskScore, goalFitScore, marketNoiseScore, asset);
  const actionPlan = generateActionPlan(profile, verdict, asset);
  const mainRecommendation = generateStrategySummary(profile, verdict, asset);
  const alternatives = compareInvestmentAlternatives(profile);

  const consultedSources: ConsultedSource[] = [
    {
      name: 'DolarAPI — Cotizaciones en tiempo real',
      type: 'dollar',
      status: marketData.dollarQuotes.source === 'dolarapi.com' ? 'live' : 'mock',
      url: 'https://dolarapi.com',
    },
    {
      name: 'Base de activos locales e internacionales',
      type: 'market_data',
      status: 'mock',
    },
    {
      name: news.length > 0 ? 'GNews / RSS Feeds financieros' : 'Noticias de ejemplo (mock)',
      type: 'news',
      status: news.length > 0 ? 'live' : 'mock',
    },
    {
      name: 'Motor de scoring InvestGuard',
      type: 'risk_reference',
      status: 'live',
    },
    {
      name: 'Investopedia — Referencias conceptuales',
      type: 'definition',
      status: 'mock',
      url: 'https://www.investopedia.com',
    },
  ];

  if (asset) {
    consultedSources.splice(1, 0, {
      name: `Datos del activo: ${asset.name}`,
      type: 'market_data',
      status: 'mock',
    });
  }

  return {
    verdict,
    mainRecommendation,
    strategySummary,
    riskScore,
    goalFitScore,
    marketNoiseScore,
    overallScore,
    riskLevel,
    goalAlignment,
    warnings,
    alternatives,
    reasoning,
    actionPlan,
    consultedSources,
    generatedAt: new Date().toISOString(),
  };
}
