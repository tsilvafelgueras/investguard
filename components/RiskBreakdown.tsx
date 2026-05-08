'use client';

import { Badge } from '@/components/ui/badge';
import { ScoreCard } from './ScoreCard';
import type { InvestmentRecommendation } from '@/types/recommendation';
import { VERDICT_LABELS } from '@/types/recommendation';
import { clsx } from 'clsx';

interface RiskBreakdownProps {
  recommendation: InvestmentRecommendation;
}

const VERDICT_BADGE_COLORS: Record<InvestmentRecommendation['verdict'], string> = {
  suitable: 'bg-green-100 text-green-800 border-green-200',
  suitable_with_caution: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  not_suitable: 'bg-red-100 text-red-800 border-red-200',
  minor_position_only: 'bg-orange-100 text-orange-800 border-orange-200',
  requires_more_analysis: 'bg-blue-100 text-blue-800 border-blue-200',
};

export function RiskBreakdown({ recommendation }: RiskBreakdownProps) {
  const { riskScore, goalFitScore, marketNoiseScore, verdict, overallScore } = recommendation;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-slate-900">Indicadores de análisis</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Score global:</span>
          <span className="text-xl font-bold text-slate-800">{overallScore}</span>
          <span className="text-sm text-slate-400">/100</span>
        </div>
      </div>

      <div className={clsx('inline-flex px-3 py-1.5 rounded-lg border text-sm font-medium', VERDICT_BADGE_COLORS[verdict])}>
        {VERDICT_LABELS[verdict]}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ScoreCard
          label="Riesgo para tu perfil"
          score={riskScore.score}
          description="Alto = mayor riesgo. Considera volatilidad, liquidez y tu tolerancia."
          invert={true}
        />
        <ScoreCard
          label="Alineación con objetivo"
          score={goalFitScore.score}
          description="Alto = mejor alineación con tu plazo, moneda y objetivo."
        />
        <ScoreCard
          label="Presión externa"
          score={marketNoiseScore.score}
          description="Alto = mayor influencia del ruido de mercado en la decisión."
          invert={true}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { title: 'Detalle: Riesgo', details: riskScore.details },
          { title: 'Detalle: Alineación', details: goalFitScore.details },
          { title: 'Detalle: Presión externa', details: marketNoiseScore.details },
        ].map(({ title, details }) =>
          Object.keys(details).length > 0 ? (
            <div key={title} className="p-3 rounded-xl border border-slate-100 bg-slate-50 space-y-2">
              <p className="text-xs font-semibold text-slate-600">{title}</p>
              {Object.entries(details).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 capitalize">{key}</span>
                  <span className="font-medium text-slate-700">{value}</span>
                </div>
              ))}
            </div>
          ) : null
        )}
      </div>
    </div>
  );
}
