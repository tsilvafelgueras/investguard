import type { UserProfile } from '@/types/userProfile';
import type { Asset } from '@/types/marketData';
import type { ScoreBreakdown } from '@/types/recommendation';

function objectiveMatchScore(objective: UserProfile['objective'], suitableFor: Asset['suitableFor'], notSuitableFor: Asset['notSuitableFor']): number {
  if (notSuitableFor.includes(objective)) return 0;
  if (suitableFor.includes(objective)) return 100;
  return 50;
}

function timeHorizonMatchScore(userHorizon: UserProfile['timeHorizon'], assetHorizons: Asset['expectedTimeHorizon']): number {
  if (assetHorizons.includes(userHorizon)) return 100;
  const order: UserProfile['timeHorizon'][] = ['lt3m', '3to12m', '1to3y', 'gt3y'];
  const userIdx = order.indexOf(userHorizon);
  const minDiff = Math.min(...assetHorizons.map((h) => Math.abs(order.indexOf(h) - userIdx)));
  return Math.max(0, 100 - minDiff * 35);
}

function liquidityMatchScore(userNeed: UserProfile['liquidityNeed'], assetLiquidity: Asset['liquidity']): number {
  const matrix: Record<UserProfile['liquidityNeed'], Record<Asset['liquidity'], number>> = {
    high: { high: 100, medium: 40, low: 0 },
    medium: { high: 100, medium: 80, low: 40 },
    low: { high: 100, medium: 100, low: 80 },
  };
  return matrix[userNeed][assetLiquidity];
}

function currencyMatchScore(userCurrency: UserProfile['referenceCurrency'], assetCurrency: Asset['currency']): number {
  if (userCurrency === 'mixed') return 80;
  if (userCurrency === 'usd' && (assetCurrency === 'USD' || assetCurrency === 'BTC' || assetCurrency === 'ETH')) return 100;
  if (userCurrency === 'ars' && assetCurrency === 'ARS') return 100;
  if (userCurrency === 'ars' && assetCurrency !== 'ARS') return 30;
  if (userCurrency === 'usd' && assetCurrency === 'ARS') return 20;
  return 60;
}

function riskToleranceMatchScore(tolerance: UserProfile['riskTolerance'], volatility: number): number {
  if (tolerance === 'high') return 100;
  if (tolerance === 'medium') {
    if (volatility <= 50) return 100;
    if (volatility <= 70) return 70;
    return 40;
  }
  if (volatility <= 20) return 100;
  if (volatility <= 40) return 60;
  if (volatility <= 60) return 30;
  return 0;
}

export function calculateGoalFitScore(profile: UserProfile, asset: Asset): ScoreBreakdown {
  const objScore = objectiveMatchScore(profile.objective, asset.suitableFor, asset.notSuitableFor);
  const horizonScore = timeHorizonMatchScore(profile.timeHorizon, asset.expectedTimeHorizon);
  const liquidityScore = liquidityMatchScore(profile.liquidityNeed, asset.liquidity);
  const currencyScore = currencyMatchScore(profile.referenceCurrency, asset.currency);
  const riskScore = riskToleranceMatchScore(profile.riskTolerance, asset.volatility);

  const score = Math.round(
    objScore * 0.30 +
    horizonScore * 0.25 +
    liquidityScore * 0.20 +
    currencyScore * 0.15 +
    riskScore * 0.10
  );

  return {
    score,
    label: 'Alineación con tu objetivo',
    details: {
      coherenciaObjetivo: Math.round(objScore * 0.30),
      ajustePlazo: Math.round(horizonScore * 0.25),
      liquidez: Math.round(liquidityScore * 0.20),
      monedaReferencia: Math.round(currencyScore * 0.15),
      toleranciaRiesgo: Math.round(riskScore * 0.10),
    },
  };
}
