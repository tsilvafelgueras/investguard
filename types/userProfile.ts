export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export type InvestmentObjective =
  | 'save'
  | 'protect'
  | 'beat_inflation'
  | 'save_usd'
  | 'long_term'
  | 'high_risk'
  | 'first_portfolio'
  | 'evaluate_asset'
  | 'emergency_fund'
  | 'monthly_invest'
  | 'lump_sum';

export type TimeHorizon = 'lt3m' | '3to12m' | '1to3y' | 'gt3y';

export type RiskTolerance = 'low' | 'medium' | 'high';

export type LiquidityNeed = 'high' | 'medium' | 'low';

export type ReferenceCurrency = 'ars' | 'usd' | 'mixed';

export type IdeaSource =
  | 'news'
  | 'social_media'
  | 'friend'
  | 'recommendation'
  | 'own_analysis'
  | 'financial_platform'
  | 'other';

export interface UserProfile {
  ageRange: string;
  experience: ExperienceLevel;
  availableAmount: number;
  monthlyContribution: number;
  objective: InvestmentObjective;
  timeHorizon: TimeHorizon;
  riskTolerance: RiskTolerance;
  liquidityNeed: LiquidityNeed;
  referenceCurrency: ReferenceCurrency;
}

export interface InvestmentIdea {
  mode: 'suggest' | 'evaluate';
  ticker?: string;
  assetName?: string;
  reason?: string;
  ideaSource?: IdeaSource;
}

export const OBJECTIVE_LABELS: Record<InvestmentObjective, string> = {
  save: 'Ahorrar a corto plazo',
  protect: 'Proteger mi capital',
  beat_inflation: 'Ganarle a la inflación',
  save_usd: 'Ahorrar en dólares',
  long_term: 'Invertir a largo plazo',
  high_risk: 'Asumir alto riesgo para mayor retorno',
  first_portfolio: 'Construir mi primera cartera',
  evaluate_asset: 'Evaluar una inversión puntual',
  emergency_fund: 'Generar un fondo de emergencia',
  monthly_invest: 'Invertir mensualmente',
  lump_sum: 'Invertir una suma puntual',
};

export const TIME_HORIZON_LABELS: Record<TimeHorizon, string> = {
  lt3m: 'Menos de 3 meses',
  '3to12m': '3 a 12 meses',
  '1to3y': '1 a 3 años',
  gt3y: 'Más de 3 años',
};

export const IDEA_SOURCE_LABELS: Record<IdeaSource, string> = {
  news: 'Noticia o artículo',
  social_media: 'Redes sociales',
  friend: 'Recomendación de conocido',
  recommendation: 'Recomendación de plataforma',
  own_analysis: 'Análisis propio',
  financial_platform: 'Plataforma financiera',
  other: 'Otra fuente',
};
