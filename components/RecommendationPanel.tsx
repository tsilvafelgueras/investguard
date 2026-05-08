'use client';

import { clsx } from 'clsx';
import type { InvestmentRecommendation } from '@/types/recommendation';
import { VERDICT_LABELS } from '@/types/recommendation';
import { CheckCircle2, AlertCircle, XCircle, Info } from 'lucide-react';

interface RecommendationPanelProps {
  recommendation: InvestmentRecommendation;
}

const VERDICT_ICONS = {
  suitable: CheckCircle2,
  suitable_with_caution: AlertCircle,
  not_suitable: XCircle,
  minor_position_only: AlertCircle,
  requires_more_analysis: Info,
};

const VERDICT_BG: Record<InvestmentRecommendation['verdict'], string> = {
  suitable: 'bg-green-50 border-green-200',
  suitable_with_caution: 'bg-yellow-50 border-yellow-200',
  not_suitable: 'bg-red-50 border-red-200',
  minor_position_only: 'bg-orange-50 border-orange-200',
  requires_more_analysis: 'bg-blue-50 border-blue-200',
};

const VERDICT_TEXT: Record<InvestmentRecommendation['verdict'], string> = {
  suitable: 'text-green-800',
  suitable_with_caution: 'text-yellow-800',
  not_suitable: 'text-red-800',
  minor_position_only: 'text-orange-800',
  requires_more_analysis: 'text-blue-800',
};

export function RecommendationPanel({ recommendation }: RecommendationPanelProps) {
  const { verdict, mainRecommendation, strategySummary } = recommendation;
  const Icon = VERDICT_ICONS[verdict];

  return (
    <div className="space-y-6">
      <div className={clsx('rounded-xl border p-5 space-y-3', VERDICT_BG[verdict])}>
        <div className="flex items-center gap-2">
          <Icon className={clsx('h-5 w-5', VERDICT_TEXT[verdict])} />
          <h3 className={clsx('font-semibold text-base', VERDICT_TEXT[verdict])}>
            {VERDICT_LABELS[verdict]}
          </h3>
        </div>
        <p className={clsx('text-sm leading-relaxed', VERDICT_TEXT[verdict])}>
          {mainRecommendation}
        </p>
      </div>

      {strategySummary.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-slate-900">Estrategia sugerida</h3>
          <div className="space-y-3">
            {strategySummary.map((item) => (
              <div key={item.category} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">{item.category}</span>
                  <span className="font-bold text-slate-900">{item.percentage}%</span>
                </div>
                <div className="relative h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-slate-700 transition-all duration-700"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500">{item.description}</p>
                <div className="flex flex-wrap gap-1">
                  {item.exampleAssets.map((asset) => (
                    <span
                      key={asset}
                      className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600"
                    >
                      {asset}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
