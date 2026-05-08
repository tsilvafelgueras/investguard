'use client';

import type { ConsultedSource } from '@/types/recommendation';
import { clsx } from 'clsx';
import { Database, Newspaper, DollarSign, ShieldCheck, BookOpen, Radio } from 'lucide-react';

interface SourceListProps {
  sources: ConsultedSource[];
}

const TYPE_ICONS: Record<ConsultedSource['type'], React.ElementType> = {
  market_data: Database,
  news: Newspaper,
  dollar: DollarSign,
  risk_reference: ShieldCheck,
  definition: BookOpen,
};

const TYPE_LABELS: Record<ConsultedSource['type'], string> = {
  market_data: 'Datos de mercado',
  news: 'Noticias',
  dollar: 'Tipo de cambio',
  risk_reference: 'Referencia de riesgo',
  definition: 'Definición',
};

export function SourceList({ sources }: SourceListProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold text-slate-900">Fuentes consultadas</h3>
      <div className="space-y-2">
        {sources.map((source, i) => {
          const Icon = TYPE_ICONS[source.type];
          return (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center h-7 w-7 rounded-md bg-slate-100">
                  <Icon className="h-3.5 w-3.5 text-slate-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">{source.name}</p>
                  <p className="text-xs text-slate-400">{TYPE_LABELS[source.type]}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {source.url && (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-slate-400 hover:text-slate-600 underline"
                  >
                    Ver fuente
                  </a>
                )}
                <span
                  className={clsx(
                    'text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1',
                    source.status === 'live'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-slate-100 text-slate-500'
                  )}
                >
                  {source.status === 'live' && <Radio className="h-2.5 w-2.5" />}
                  {source.status === 'live' ? 'En vivo' : 'Mock'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
