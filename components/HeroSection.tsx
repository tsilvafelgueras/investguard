'use client';

import { Shield, TrendingUp, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWizard } from '@/context/WizardContext';

export function HeroSection() {
  const { setStep } = useWizard();

  return (
    <div className="flex flex-col items-center text-center gap-10 py-12 px-4 max-w-4xl mx-auto">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-medium">
          <Shield className="h-4 w-4" />
          Análisis basado en datos reales
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
          InvestGuard
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Tu asesor digital de inversiones. Analizamos tu perfil, tu objetivo y el contexto de mercado
          para darte una recomendación razonada y accionable.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl">
        {[
          {
            icon: BarChart3,
            title: 'Datos reales',
            desc: 'Cotizaciones, noticias y contexto económico actualizado',
          },
          {
            icon: Shield,
            title: 'Scoring personalizado',
            desc: 'Riesgo, coherencia y presión externa calculados para tu perfil',
          },
          {
            icon: TrendingUp,
            title: 'Recomendación accionable',
            desc: 'No un dashboard: una conclusión clara con sustento',
          },
        ].map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="flex flex-col gap-2 p-4 rounded-xl border border-slate-200 bg-white text-left"
          >
            <Icon className="h-5 w-5 text-slate-700" />
            <p className="font-semibold text-slate-800 text-sm">{title}</p>
            <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <Button
        size="lg"
        className="px-10 py-6 text-base font-semibold rounded-xl"
        onClick={() => setStep(1)}
      >
        Comenzar análisis
      </Button>

      <p className="text-xs text-slate-400 max-w-lg">
        No pedimos datos personales ni información bancaria. El análisis se procesa localmente y
        ningún dato se almacena.
      </p>
    </div>
  );
}
