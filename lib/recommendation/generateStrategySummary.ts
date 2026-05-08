import type { UserProfile } from '@/types/userProfile';
import type { Asset } from '@/types/marketData';
import type { RecommendationVerdict } from '@/types/recommendation';
import { OBJECTIVE_LABELS, TIME_HORIZON_LABELS } from '@/types/userProfile';

export function generateStrategySummary(
  profile: UserProfile,
  verdict: RecommendationVerdict,
  asset?: Asset
): string {
  const objectiveLabel = OBJECTIVE_LABELS[profile.objective];
  const horizonLabel = TIME_HORIZON_LABELS[profile.timeHorizon];
  const riskLabel = { low: 'baja', medium: 'media', high: 'alta' }[profile.riskTolerance];
  const liquidityLabel = { high: 'alta', medium: 'media', low: 'baja' }[profile.liquidityNeed];

  if (asset) {
    if (verdict === 'suitable') {
      return `Para tu perfil —objetivo de "${objectiveLabel}", plazo de ${horizonLabel}, tolerancia al riesgo ${riskLabel} y necesidad de liquidez ${liquidityLabel}— ${asset.name} presenta una alineación razonable. La estrategia conveniente sería incluirlo dentro de una cartera diversificada, sin concentrar más del 30-40% del capital disponible en este activo.`;
    }
    if (verdict === 'suitable_with_caution') {
      return `Para tu objetivo de "${objectiveLabel}" con plazo de ${horizonLabel}, ${asset.name} puede ser una opción válida con reservas. La exposición debería ser limitada (15-25% del capital) y complementarse con instrumentos de menor riesgo. El contexto de mercado actual requiere cautela adicional.`;
    }
    if (verdict === 'not_suitable') {
      return `Para tu objetivo de "${objectiveLabel}" y tu perfil conservador con plazo de ${horizonLabel}, ${asset.name} no parece la alternativa más conveniente. La estrategia más adecuada para tu situación priorizaría instrumentos de alta liquidez, bajo riesgo y menor exposición a la volatilidad de mercado.`;
    }
    if (verdict === 'minor_position_only') {
      return `${asset.name} podría considerarse como una posición secundaria (máximo 10-15% de la cartera) dentro de una estrategia más amplia. El núcleo de tu portafolio para el objetivo de "${objectiveLabel}" debería estar en activos más conservadores y líquidos.`;
    }
    return `La evaluación de ${asset.name} para tu objetivo de "${objectiveLabel}" arroja señales mixtas. Antes de tomar una decisión, conviene revisar el contexto actual del activo y considerar alternativas más alineadas con tu perfil.`;
  }

  if (profile.objective === 'emergency_fund' || profile.liquidityNeed === 'high') {
    return `Para constituir un fondo de emergencia o una reserva de alta liquidez, la estrategia recomendada es mantener el capital en instrumentos accesibles y de bajo riesgo. La prioridad es la disponibilidad inmediata del dinero, no la maximización del retorno.`;
  }

  if (profile.objective === 'long_term' || profile.objective === 'high_risk') {
    return `Con un objetivo de largo plazo y tolerancia ${riskLabel} al riesgo, la estrategia conveniente combina renta variable internacional y local con una base de renta fija. El horizonte de ${horizonLabel} permite absorber la volatilidad del mercado y aprovechar el crecimiento compuesto.`;
  }

  return `Para tu objetivo de "${objectiveLabel}" con plazo de ${horizonLabel} y perfil de riesgo ${riskLabel}, la estrategia recomendada equilibra liquidez, cobertura y potencial de crecimiento según los parámetros declarados.`;
}
