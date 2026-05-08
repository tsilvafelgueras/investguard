import type { UserProfile } from '@/types/userProfile';
import type { AlternativeAsset } from '@/types/recommendation';

const ALL_ALTERNATIVES: AlternativeAsset[] = [
  {
    name: 'Money Market (FCI)',
    assetType: 'Fondo de Inversión',
    risk: 'low',
    liquidity: 'high',
    suggestedHorizon: 'Menos de 3 meses',
    returnPotential: 'low',
    objectiveMatch: 'high',
    notes: 'Rescate en 24hs. Ideal para liquidez inmediata y fondos de emergencia.',
  },
  {
    name: 'Caución Bursátil',
    assetType: 'Renta Fija CP',
    risk: 'low',
    liquidity: 'medium',
    suggestedHorizon: '1 a 30 días',
    returnPotential: 'low',
    objectiveMatch: 'high',
    notes: 'Tasa fija y predecible. Buen complemento de money market.',
  },
  {
    name: 'Dólar MEP',
    assetType: 'Cobertura Cambiaria',
    risk: 'medium',
    liquidity: 'high',
    suggestedHorizon: '3 a 12 meses',
    returnPotential: 'medium',
    objectiveMatch: 'medium',
    notes: 'Acceso legal a dólares. Protección contra devaluación.',
  },
  {
    name: 'FCI Renta Mixta',
    assetType: 'Fondo Diversificado',
    risk: 'medium',
    liquidity: 'medium',
    suggestedHorizon: '6 a 18 meses',
    returnPotential: 'medium',
    objectiveMatch: 'medium',
    notes: 'Gestión profesional. Diversificación automática sin expertise requerido.',
  },
  {
    name: 'CEDEAR Blue-chip (AAPL/SPY)',
    assetType: 'CEDEAR',
    risk: 'medium',
    liquidity: 'high',
    suggestedHorizon: '1 a 3 años',
    returnPotential: 'medium',
    objectiveMatch: 'medium',
    notes: 'Exposición a empresas globales en pesos. Cubre riesgo cambiario.',
  },
  {
    name: 'Acción Local (GGAL/YPF)',
    assetType: 'Renta Variable Local',
    risk: 'high',
    liquidity: 'high',
    suggestedHorizon: 'Más de 2 años',
    returnPotential: 'high',
    objectiveMatch: 'low',
    notes: 'Alto potencial pero con riesgo político y regulatorio local.',
  },
  {
    name: 'Bono Soberano CER',
    assetType: 'Bono',
    risk: 'medium',
    liquidity: 'medium',
    suggestedHorizon: '1 a 3 años',
    returnPotential: 'medium',
    objectiveMatch: 'medium',
    notes: 'Ajusta por inflación (CER). Protege el poder adquisitivo real.',
  },
  {
    name: 'ETF S&P 500 (SPY)',
    assetType: 'ETF Internacional',
    risk: 'medium',
    liquidity: 'high',
    suggestedHorizon: 'Más de 3 años',
    returnPotential: 'high',
    objectiveMatch: 'medium',
    notes: 'Diversificación global automática. Referencia histórica del mercado americano.',
  },
  {
    name: 'Bitcoin',
    assetType: 'Criptoactivo',
    risk: 'high',
    liquidity: 'high',
    suggestedHorizon: 'Más de 3 años',
    returnPotential: 'high',
    objectiveMatch: 'low',
    notes: 'Muy alta volatilidad. Solo para perfiles con tolerancia alta y horizonte largo.',
  },
];

export function compareInvestmentAlternatives(profile: UserProfile): AlternativeAsset[] {
  const { objective, riskTolerance, timeHorizon, liquidityNeed } = profile;

  return ALL_ALTERNATIVES.map((alt) => {
    let match: 'high' | 'medium' | 'low' = alt.objectiveMatch;

    if (liquidityNeed === 'high' && alt.liquidity === 'low') match = 'low';
    if (liquidityNeed === 'high' && alt.liquidity === 'high') match = match === 'low' ? 'medium' : match;

    if (riskTolerance === 'low' && alt.risk === 'high') match = 'low';
    if (riskTolerance === 'high' && alt.risk === 'high') match = match === 'low' ? 'medium' : match;

    if (['save', 'emergency_fund', 'protect'].includes(objective) && alt.risk === 'low') match = 'high';
    if (['long_term', 'high_risk'].includes(objective) && alt.returnPotential === 'high') {
      match = match === 'low' ? 'medium' : 'high';
    }
    if (objective === 'save_usd' && alt.assetType === 'Cobertura Cambiaria') match = 'high';
    if (objective === 'beat_inflation' && alt.name.includes('CER')) match = 'high';

    const order: UserProfile['timeHorizon'][] = ['lt3m', '3to12m', '1to3y', 'gt3y'];
    const userIdx = order.indexOf(timeHorizon);
    const horizonMap: Record<string, number> = {
      'Menos de 3 meses': 0,
      '1 a 30 días': 0,
      '3 a 12 meses': 1,
      '6 a 18 meses': 1,
      '1 a 3 años': 2,
      'Más de 2 años': 2,
      'Más de 3 años': 3,
    };
    const altIdx = horizonMap[alt.suggestedHorizon] ?? 2;
    if (altIdx > userIdx + 1) match = match === 'high' ? 'medium' : 'low';

    return { ...alt, objectiveMatch: match };
  }).sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.objectiveMatch] - order[b.objectiveMatch];
  });
}
