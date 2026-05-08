import type { UserProfile } from '@/types/userProfile';
import type { Asset } from '@/types/marketData';
import type { RecommendationVerdict } from '@/types/recommendation';
import { OBJECTIVE_LABELS } from '@/types/userProfile';

export function generateActionPlan(
  profile: UserProfile,
  verdict: RecommendationVerdict,
  asset?: Asset
): string {
  const objectiveLabel = OBJECTIVE_LABELS[profile.objective];

  if (verdict === 'suitable') {
    if (asset) {
      return `Considerando tu objetivo de "${objectiveLabel}", tu plazo y tu tolerancia al riesgo, ${asset.name} parece una alternativa razonablemente alineada. Antes de invertir, verificá que el precio actual no refleje una suba reciente sin fundamentos, revisá la proporción del capital que vas a destinar y asegurate de no concentrar más del 30-40% en un solo activo. Esta recomendación se basa en los datos disponibles y debería revisarse si cambia el contexto de mercado.`;
    }
    return `La estrategia sugerida es compatible con tu objetivo de "${objectiveLabel}". Comenzá por los instrumentos de menor riesgo y mayor liquidez, y avanzá gradualmente hacia los de mayor potencial de retorno a medida que ganás experiencia y confianza. Revisá la cartera cada 3 meses o ante cambios relevantes en el contexto económico.`;
  }

  if (verdict === 'suitable_with_caution') {
    if (asset) {
      return `${asset.name} puede tener sentido dentro de una estrategia más amplia, pero no debería ser el único activo ni representar más del 20-25% del capital disponible. El riesgo es manejable si tu plazo es el correcto y podés tolerar variaciones temporales en el precio. Complementá con instrumentos de menor riesgo para equilibrar la cartera.`;
    }
    return `La estrategia sugerida para tu objetivo de "${objectiveLabel}" es viable, pero requiere atención al contexto actual. Mantené liquidez suficiente y evitá concentrarte en un solo tipo de activo. Revisá periódicamente si la estrategia sigue siendo adecuada según cómo evolucione la situación macroeconómica.`;
  }

  if (verdict === 'not_suitable') {
    if (asset) {
      return `Para tu objetivo de "${objectiveLabel}" y las características de tu perfil, ${asset.name} no parece la alternativa más adecuada en este momento. La combinación de tu plazo corto, tu necesidad de liquidez o tu tolerancia baja al riesgo no es compatible con las características del activo. Una estrategia más alineada con tu perfil priorizaría instrumentos de menor volatilidad y mayor liquidez. Si igualmente querés tener alguna exposición, considerá limitar la posición a un porcentaje muy reducido del capital.`;
    }
    return `La estrategia solicitada no parece consistente con tu perfil actual. Antes de avanzar, revisá si tu objetivo, plazo o tolerancia al riesgo son los correctos. Una estrategia más conservadora priorizaría capital preservado y liquidez, especialmente en el corto plazo.`;
  }

  if (verdict === 'minor_position_only') {
    if (asset) {
      return `Si tu interés en ${asset.name} persiste, la forma más prudente de incluirlo es como una posición menor: no más del 10-15% de la cartera total. El núcleo de tu estrategia debería estar en activos más coherentes con tu objetivo y plazo. Esta posición menor puede funcionar como aprendizaje o exposición controlada a mayor riesgo, sin comprometer el objetivo principal.`;
    }
    return `La estrategia puede incorporar activos de mayor riesgo como posición complementaria, pero el núcleo de la cartera debería estar alineado con tu objetivo principal de "${objectiveLabel}".`;
  }

  if (asset) {
    return `La evaluación de ${asset.name} requiere mayor análisis antes de tomar una decisión. El contexto de mercado actual, la evolución reciente del precio y algunos aspectos de tu perfil generan señales mixtas. Recomendamos revisar la información disponible con más detalle o consultar con un asesor financiero regulado antes de proceder.`;
  }
  return `La estrategia requiere mayor análisis dado el contexto actual. Se recomienda comenzar con posiciones conservadoras y ampliar la exposición gradualmente a medida que el panorama sea más claro.`;
}
