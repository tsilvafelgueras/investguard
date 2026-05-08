import type { UserProfile } from '@/types/userProfile';
import type { Asset } from '@/types/marketData';
import type { InvestmentIdea } from '@/types/userProfile';
import type { Warning } from '@/types/recommendation';

export function generateWarnings(profile: UserProfile, idea: InvestmentIdea, asset?: Asset): Warning[] {
  const warnings: Warning[] = [];

  if (!asset) return warnings;

  if (asset.recentReturn7d > 20) {
    warnings.push({
      level: 'critical',
      message: `El activo acumula una suba del ${asset.recentReturn7d}% en los últimos 7 días. Entrar después de una suba significativa aumenta el riesgo de corrección.`,
    });
  } else if (asset.recentReturn7d > 10) {
    warnings.push({
      level: 'warning',
      message: `El activo tuvo una suba reciente del ${asset.recentReturn7d}% en 7 días. Conviene evaluar si los fundamentos respaldan el movimiento.`,
    });
  }

  if (asset.mediaExposure === 'very_high') {
    warnings.push({
      level: 'warning',
      message: 'La exposición mediática del activo es muy alta. Parte del precio puede reflejar ruido de mercado más que fundamentos reales.',
    });
  } else if (asset.mediaExposure === 'high') {
    warnings.push({
      level: 'info',
      message: 'El activo tiene alta cobertura mediática en este momento. Es recomendable verificar que la decisión no esté influenciada por la tendencia reciente.',
    });
  }

  const order: UserProfile['timeHorizon'][] = ['lt3m', '3to12m', '1to3y', 'gt3y'];
  const userIdx = order.indexOf(profile.timeHorizon);
  const minAssetIdx = Math.min(...asset.expectedTimeHorizon.map((h) => order.indexOf(h)));
  if (minAssetIdx > userIdx + 1) {
    warnings.push({
      level: 'critical',
      message: 'El plazo declarado es demasiado corto para un activo con este nivel de volatilidad. Una salida anticipada podría implicar pérdidas.',
    });
  } else if (minAssetIdx > userIdx) {
    warnings.push({
      level: 'warning',
      message: 'El plazo de inversión declarado es menor al horizonte sugerido para este activo. Existe riesgo de liquidar en un momento desfavorable.',
    });
  }

  if (profile.liquidityNeed === 'high' && asset.liquidity === 'low') {
    warnings.push({
      level: 'critical',
      message: 'Indicaste necesidad de alta liquidez, pero este activo tiene baja liquidez. Podría ser difícil rescatar el capital cuando lo necesites.',
    });
  } else if (profile.liquidityNeed === 'high' && asset.liquidity === 'medium') {
    warnings.push({
      level: 'warning',
      message: 'La liquidez del activo es moderada. Si necesitás el dinero en el corto plazo, evaluá si podés asumir ese riesgo.',
    });
  }

  if (idea.mode === 'evaluate' && (idea.ideaSource === 'social_media' || idea.ideaSource === 'friend')) {
    warnings.push({
      level: 'warning',
      message: 'La idea proviene de una fuente externa no especializada. Las decisiones de inversión basadas en recomendaciones informales tienden a tener peores resultados que las fundadas en análisis propio.',
    });
  }

  if (profile.objective === 'emergency_fund' && asset.volatility > 30) {
    warnings.push({
      level: 'critical',
      message: 'Un fondo de emergencia requiere capital accesible y estable. Este activo tiene una volatilidad que no es compatible con ese objetivo.',
    });
  }

  if (asset.currencyRisk > 60 && profile.referenceCurrency === 'ars') {
    warnings.push({
      level: 'info',
      message: 'El activo tiene exposición significativa al tipo de cambio. Cualquier variación cambiaria importante afectará el valor medido en pesos.',
    });
  }

  if (asset.recentReturn30d > 35) {
    warnings.push({
      level: 'warning',
      message: `El activo subió un ${asset.recentReturn30d}% en 30 días. Cuando una tendencia reciente es el principal argumento de inversión, aumenta el riesgo de entrar tarde.`,
    });
  }

  if (profile.riskTolerance === 'low' && asset.volatility > 60) {
    warnings.push({
      level: 'critical',
      message: 'Tu tolerancia a pérdidas es baja, pero este activo tiene volatilidad alta. Es probable que una caída del mercado genere una experiencia de pérdida que no estés dispuesto a sostener.',
    });
  } else if (profile.riskTolerance === 'low' && asset.volatility > 40) {
    warnings.push({
      level: 'warning',
      message: 'Tu perfil es conservador y este activo puede sufrir caídas temporales significativas. Asegurate de poder mantener la inversión sin necesidad de rescatar en pérdida.',
    });
  }

  return warnings;
}
