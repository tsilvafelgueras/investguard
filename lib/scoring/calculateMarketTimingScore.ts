import type { Asset } from '@/types/marketData';
import type { InvestmentIdea, IdeaSource } from '@/types/userProfile';
import type { ScoreBreakdown } from '@/types/recommendation';

const WEAK_EXTERNAL_SOURCES: IdeaSource[] = ['social_media', 'friend', 'recommendation'];
const NOISY_SOURCES: IdeaSource[] = ['social_media', 'friend'];

const WEAK_REASON_PATTERNS = [
  'subiendo',
  'sube',
  'todo el mundo',
  'todos hablan',
  'está de moda',
  'me dijeron',
  'escuché',
  'vi en',
  'recomendaron',
  'tendencia',
];

function detectWeakReason(reason?: string): number {
  if (!reason) return 20;
  const lower = reason.toLowerCase();
  const matches = WEAK_REASON_PATTERNS.filter((p) => lower.includes(p));
  return Math.min(matches.length * 30, 80);
}

function recentPriceScore(return7d: number): number {
  if (return7d > 25) return 90;
  if (return7d > 15) return 70;
  if (return7d > 8) return 45;
  if (return7d > 3) return 20;
  if (return7d < -10) return 15;
  return 5;
}

function mediaScore(exposure: Asset['mediaExposure']): number {
  return { low: 5, medium: 25, high: 55, very_high: 85 }[exposure];
}

function sourceScore(source?: IdeaSource): number {
  if (!source) return 10;
  if (NOISY_SOURCES.includes(source)) return 70;
  if (WEAK_EXTERNAL_SOURCES.includes(source)) return 45;
  return 10;
}

export function calculateMarketTimingScore(asset: Asset, idea: InvestmentIdea): ScoreBreakdown {
  const priceComponent = recentPriceScore(asset.recentReturn7d);
  const mediaComponent = mediaScore(asset.mediaExposure);
  const sourceComponent = idea.mode === 'evaluate' ? sourceScore(idea.ideaSource) : 10;
  const reasonComponent = idea.mode === 'evaluate' ? detectWeakReason(idea.reason) : 10;
  const momentumComponent = asset.recentReturn30d > 30 ? 60 : asset.recentReturn30d > 15 ? 35 : 10;
  const sentimentComponent = asset.sentiment === 'positive' ? 30 : asset.sentiment === 'negative' ? 10 : 15;

  const score = Math.min(
    Math.round(
      priceComponent * 0.25 +
        mediaComponent * 0.25 +
        sourceComponent * 0.20 +
        reasonComponent * 0.15 +
        momentumComponent * 0.10 +
        sentimentComponent * 0.05
    ),
    100
  );

  return {
    score,
    label: 'Influencia externa sobre la decisión',
    details: {
      subidaReciente: Math.round(priceComponent * 0.25),
      exposiciónMediatica: Math.round(mediaComponent * 0.25),
      fuenteIdea: Math.round(sourceComponent * 0.20),
      motivoIngresado: Math.round(reasonComponent * 0.15),
      momentoMercado: Math.round(momentumComponent * 0.10),
      sentimientoMercado: Math.round(sentimentComponent * 0.05),
    },
  };
}
