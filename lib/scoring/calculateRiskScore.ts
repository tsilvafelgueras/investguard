import type { UserProfile } from '@/types/userProfile';
import type { Asset, Liquidity } from '@/types/marketData';
import type { ScoreBreakdown } from '@/types/recommendation';

function liquidityPenalty(assetLiquidity: Liquidity, userNeed: UserProfile['liquidityNeed']): number {
  const matrix: Record<Liquidity, Record<UserProfile['liquidityNeed'], number>> = {
    high: { high: 0, medium: 0, low: 0 },
    medium: { high: 40, medium: 15, low: 0 },
    low: { high: 80, medium: 50, low: 10 },
  };
  return matrix[assetLiquidity][userNeed];
}

function complexityScore(complexity: Asset['complexity']): number {
  return { low: 10, medium: 40, high: 70 }[complexity];
}

function timeHorizonMismatch(userHorizon: UserProfile['timeHorizon'], assetHorizons: Asset['expectedTimeHorizon']): number {
  if (assetHorizons.includes(userHorizon)) return 0;

  const order: UserProfile['timeHorizon'][] = ['lt3m', '3to12m', '1to3y', 'gt3y'];
  const userIdx = order.indexOf(userHorizon);

  const minAsset = Math.min(...assetHorizons.map((h) => order.indexOf(h)));
  const diff = Math.abs(userIdx - minAsset);

  return diff * 25;
}

function lossToleranceMismatch(tolerance: UserProfile['riskTolerance'], volatility: number): number {
  if (tolerance === 'high') return 0;
  if (tolerance === 'medium') return volatility > 60 ? (volatility - 60) * 0.5 : 0;
  return volatility > 30 ? (volatility - 30) * 0.8 : 0;
}

export function calculateRiskScore(profile: UserProfile, asset?: Asset): ScoreBreakdown {
  if (!asset) {
    const base = profile.riskTolerance === 'low' ? 30 : profile.riskTolerance === 'medium' ? 50 : 70;
    return {
      score: base,
      label: 'Riesgo del perfil',
      details: { perfilRiesgo: base },
    };
  }

  const volatilityComponent = asset.volatility * 0.25;
  const liquidityComponent = liquidityPenalty(asset.liquidity, profile.liquidityNeed) * 0.20;
  const complexityComponent = complexityScore(asset.complexity) * 0.10;
  const currencyComponent = asset.currencyRisk * 0.15;
  const concentrationComponent = 20 * 0.10;
  const horizonComponent = Math.min(timeHorizonMismatch(profile.timeHorizon, asset.expectedTimeHorizon), 100) * 0.10;
  const toleranceComponent = Math.min(lossToleranceMismatch(profile.riskTolerance, asset.volatility), 100) * 0.05;
  const macroComponent = asset.macroRisk * 0.05;

  const score = Math.min(
    Math.round(
      volatilityComponent +
        liquidityComponent +
        complexityComponent +
        currencyComponent +
        concentrationComponent +
        horizonComponent +
        toleranceComponent +
        macroComponent
    ),
    100
  );

  return {
    score,
    label: 'Riesgo del activo para tu perfil',
    details: {
      volatilidad: Math.round(volatilityComponent),
      liquidez: Math.round(liquidityComponent),
      complejidad: Math.round(complexityComponent),
      riesgoCambiario: Math.round(currencyComponent),
      concentración: Math.round(concentrationComponent),
      desajustePlazo: Math.round(horizonComponent),
      toleranciaPérdidas: Math.round(toleranceComponent),
      contextMacro: Math.round(macroComponent),
    },
  };
}
