export type RecommendationVerdict =
  | 'suitable'
  | 'suitable_with_caution'
  | 'not_suitable'
  | 'minor_position_only'
  | 'requires_more_analysis';

export interface ScoreBreakdown {
  score: number;
  label: string;
  details: Record<string, number>;
}

export interface PortfolioAllocation {
  category: string;
  percentage: number;
  description: string;
  exampleAssets: string[];
}

export type WarningLevel = 'info' | 'warning' | 'critical';

export interface Warning {
  level: WarningLevel;
  message: string;
}

export type SourceType = 'market_data' | 'news' | 'dollar' | 'risk_reference' | 'definition';
export type SourceStatus = 'live' | 'mock';

export interface ConsultedSource {
  name: string;
  type: SourceType;
  status: SourceStatus;
  url?: string;
}

export interface AlternativeAsset {
  name: string;
  assetType: string;
  risk: 'low' | 'medium' | 'high';
  liquidity: 'high' | 'medium' | 'low';
  suggestedHorizon: string;
  returnPotential: 'low' | 'medium' | 'high';
  objectiveMatch: 'high' | 'medium' | 'low';
  notes: string;
}

export interface InvestmentRecommendation {
  verdict: RecommendationVerdict;
  mainRecommendation: string;
  strategySummary: PortfolioAllocation[];
  riskScore: ScoreBreakdown;
  goalFitScore: ScoreBreakdown;
  marketNoiseScore: ScoreBreakdown;
  overallScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  goalAlignment: 'high' | 'medium' | 'low';
  warnings: Warning[];
  alternatives: AlternativeAsset[];
  reasoning: string[];
  actionPlan: string;
  consultedSources: ConsultedSource[];
  generatedAt: string;
}

export const VERDICT_LABELS: Record<RecommendationVerdict, string> = {
  suitable: 'Conveniente para tu perfil',
  suitable_with_caution: 'Conveniente con cautela',
  not_suitable: 'No parece conveniente',
  minor_position_only: 'Solo como posición menor',
  requires_more_analysis: 'Requiere mayor análisis',
};

export const VERDICT_COLORS: Record<RecommendationVerdict, string> = {
  suitable: 'text-green-700 bg-green-50 border-green-200',
  suitable_with_caution: 'text-yellow-700 bg-yellow-50 border-yellow-200',
  not_suitable: 'text-red-700 bg-red-50 border-red-200',
  minor_position_only: 'text-orange-700 bg-orange-50 border-orange-200',
  requires_more_analysis: 'text-blue-700 bg-blue-50 border-blue-200',
};
