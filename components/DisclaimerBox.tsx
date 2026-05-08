'use client';

import { AlertTriangle } from 'lucide-react';

export function DisclaimerBox() {
  return (
    <div className="w-full bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex gap-3 items-start text-sm text-amber-800">
      <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-amber-600" />
      <p>
        <strong>Prototipo académico.</strong> InvestGuard es un proyecto de investigación desarrollado
        para la materia Tecnología para las Finanzas. Sus recomendaciones son orientativas, basadas en
        datos disponibles y modelos de scoring, y <strong>no reemplazan el asesoramiento financiero
        profesional regulado.</strong> Consultá con un asesor habilitado antes de tomar decisiones de
        inversión.
      </p>
    </div>
  );
}
