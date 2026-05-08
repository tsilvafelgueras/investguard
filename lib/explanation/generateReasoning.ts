import type { UserProfile } from '@/types/userProfile';
import type { Asset } from '@/types/marketData';
import type { ScoreBreakdown, RecommendationVerdict } from '@/types/recommendation';
import { OBJECTIVE_LABELS, TIME_HORIZON_LABELS } from '@/types/userProfile';

export function generateReasoning(
  profile: UserProfile,
  verdict: RecommendationVerdict,
  riskScore: ScoreBreakdown,
  goalFitScore: ScoreBreakdown,
  marketNoiseScore: ScoreBreakdown,
  asset?: Asset
): string[] {
  const reasons: string[] = [];

  const objectiveLabel = OBJECTIVE_LABELS[profile.objective];
  const horizonLabel = TIME_HORIZON_LABELS[profile.timeHorizon];

  reasons.push(
    `Tu objetivo principal es "${objectiveLabel}" con un plazo de "${horizonLabel}" y tolerancia al riesgo ${profile.riskTolerance === 'low' ? 'baja' : profile.riskTolerance === 'medium' ? 'media' : 'alta'}.`
  );

  if (asset) {
    if (goalFitScore.score >= 65) {
      reasons.push(
        `La alineación con el objetivo es alta (${goalFitScore.score}/100): el activo encaja bien con tu plazo, necesidad de liquidez y moneda de referencia.`
      );
    } else if (goalFitScore.score >= 40) {
      reasons.push(
        `La alineación con el objetivo es parcial (${goalFitScore.score}/100). Algunos factores del activo no coinciden completamente con lo que buscás: revisa especialmente el plazo y la liquidez.`
      );
    } else {
      reasons.push(
        `La alineación con el objetivo es baja (${goalFitScore.score}/100). El activo presenta características que no se ajustan bien a tu perfil ni a tu objetivo declarado.`
      );
    }

    if (riskScore.score >= 65) {
      reasons.push(
        `El nivel de riesgo para tu perfil es alto (${riskScore.score}/100). Los principales factores son: volatilidad del activo (${asset.volatility}/100), riesgo cambiario (${asset.currencyRisk}/100) y riesgo macro (${asset.macroRisk}/100).`
      );
    } else if (riskScore.score >= 40) {
      reasons.push(
        `El riesgo es moderado (${riskScore.score}/100). El activo presenta volatilidad manejable para algunos perfiles, pero conviene monitorear el contexto macro y cambiario.`
      );
    } else {
      reasons.push(
        `El riesgo calculado para tu perfil es bajo (${riskScore.score}/100), lo que sugiere que el activo es relativamente consistente con tu tolerancia declarada.`
      );
    }

    if (marketNoiseScore.score >= 65) {
      reasons.push(
        `El indicador de presión externa de mercado es alto (${marketNoiseScore.score}/100). Existe el riesgo de que la decisión esté influenciada por la tendencia reciente o por fuentes de información poco fundamentadas, más que por un análisis sólido.`
      );
    } else if (marketNoiseScore.score >= 40) {
      reasons.push(
        `El indicador de presión externa es moderado (${marketNoiseScore.score}/100). Hay cierta exposición mediática o tendencia reciente que vale la pena considerar al tomar la decisión.`
      );
    }
  } else {
    if (profile.objective === 'emergency_fund' || profile.liquidityNeed === 'high') {
      reasons.push(
        'La estrategia prioriza liquidez inmediata y bajo riesgo, ya que indicaste necesidad de acceso rápido al capital.'
      );
    }
    if (profile.riskTolerance === 'high' && (profile.timeHorizon === 'gt3y' || profile.timeHorizon === '1to3y')) {
      reasons.push(
        'Con tolerancia alta al riesgo y un horizonte de largo plazo, la estrategia incorpora mayor exposición a activos de crecimiento y diversificación internacional.'
      );
    }
    if (profile.referenceCurrency === 'usd') {
      reasons.push(
        'Dado que tu objetivo está denominado en dólares, la estrategia incluye instrumentos con cobertura cambiaria o denominados en USD.'
      );
    }
    if (profile.objective === 'beat_inflation') {
      reasons.push(
        'La estrategia contempla instrumentos ajustados por inflación (CER/UVA) y cobertura cambiaria para proteger el poder adquisitivo real del capital.'
      );
    }
  }

  if (verdict === 'not_suitable') {
    reasons.push(
      'El análisis combinado de alineación con el objetivo, nivel de riesgo y contexto de mercado indica que esta opción no es adecuada para el perfil declarado en este momento.'
    );
  } else if (verdict === 'minor_position_only') {
    reasons.push(
      'Si igualmente se desea incluir este activo, la estrategia más prudente sería limitarlo a una posición menor (no más del 10-15% de la cartera) como complemento, no como núcleo de la inversión.'
    );
  }

  return reasons;
}
