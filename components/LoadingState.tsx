'use client';

import { Loader2 } from 'lucide-react';

export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-6">
      <Loader2 className="h-10 w-10 animate-spin text-slate-600" />
      <div className="text-center space-y-2">
        <p className="text-lg font-medium text-slate-800">Analizando tu perfil...</p>
        <p className="text-sm text-slate-500">
          Estamos procesando tu información, consultando datos de mercado y calculando los indicadores.
        </p>
      </div>
      <div className="flex gap-2 mt-2">
        {['Perfil', 'Mercado', 'Scoring', 'Recomendación'].map((label, i) => (
          <span
            key={label}
            className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-500"
            style={{ animationDelay: `${i * 0.3}s` }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
