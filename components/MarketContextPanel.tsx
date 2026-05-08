'use client';

import type { MarketContextData } from '@/types/marketData';
import { TrendingUp, DollarSign } from 'lucide-react';

interface MarketContextPanelProps {
  marketData?: MarketContextData;
  dollarData?: MarketContextData['dollarQuotes'];
  inflationMonthly?: number;
  inflationYearly?: number;
  referenceRate?: number;
}

export function MarketContextPanel({
  dollarData,
  inflationMonthly,
  inflationYearly,
  referenceRate,
}: MarketContextPanelProps) {
  if (!dollarData) return null;

  const dollarEntries = [
    { label: 'Oficial', value: dollarData.oficial },
    { label: 'Blue', value: dollarData.blue },
    { label: 'MEP', value: dollarData.mep },
    { label: 'CCL', value: dollarData.ccl },
    { label: 'Cripto', value: dollarData.crypto },
    { label: 'Tarjeta', value: dollarData.tarjeta },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-slate-900">Contexto de mercado</h3>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <DollarSign className="h-4 w-4" />
          Cotizaciones del dólar
          <span className="text-xs text-slate-400 font-normal">
            ({dollarData.source === 'mock' ? 'datos de ejemplo' : 'en vivo'})
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {dollarEntries.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-0.5 p-2.5 rounded-lg border border-slate-200 bg-white text-center">
              <span className="text-xs text-slate-400">{label}</span>
              <span className="text-sm font-bold text-slate-800">
                ${value.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </span>
            </div>
          ))}
        </div>
      </div>

      {(inflationMonthly || inflationYearly || referenceRate) && (
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600 mt-2">
          <TrendingUp className="h-4 w-4" />
          Indicadores macroeconómicos
        </div>
      )}
      <div className="grid grid-cols-3 gap-3">
        {inflationMonthly != null && (
          <div className="p-3 rounded-lg border border-slate-200 bg-white text-center">
            <p className="text-xs text-slate-400">Inflación mensual</p>
            <p className="text-lg font-bold text-slate-800">{inflationMonthly}%</p>
          </div>
        )}
        {inflationYearly != null && (
          <div className="p-3 rounded-lg border border-slate-200 bg-white text-center">
            <p className="text-xs text-slate-400">Inflación anual</p>
            <p className="text-lg font-bold text-slate-800">{inflationYearly}%</p>
          </div>
        )}
        {referenceRate != null && (
          <div className="p-3 rounded-lg border border-slate-200 bg-white text-center">
            <p className="text-xs text-slate-400">Tasa referencia</p>
            <p className="text-lg font-bold text-slate-800">{referenceRate}%</p>
          </div>
        )}
      </div>
    </div>
  );
}
