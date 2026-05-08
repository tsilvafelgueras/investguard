'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useWizard } from '@/context/WizardContext';
import type { InvestmentObjective, TimeHorizon, RiskTolerance, LiquidityNeed, ReferenceCurrency } from '@/types/userProfile';
import { OBJECTIVE_LABELS, TIME_HORIZON_LABELS } from '@/types/userProfile';
import { clsx } from 'clsx';

const OBJECTIVES = Object.entries(OBJECTIVE_LABELS) as [InvestmentObjective, string][];
const HORIZONS = Object.entries(TIME_HORIZON_LABELS) as [TimeHorizon, string][];

export function InvestmentGoalForm() {
  const { updateProfile, setStep } = useWizard();
  const [objective, setObjective] = useState<InvestmentObjective>('save');
  const [timeHorizon, setTimeHorizon] = useState<TimeHorizon>('3to12m');
  const [riskTolerance, setRiskTolerance] = useState<RiskTolerance>('medium');
  const [liquidityNeed, setLiquidityNeed] = useState<LiquidityNeed>('medium');
  const [referenceCurrency, setReferenceCurrency] = useState<ReferenceCurrency>('ars');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ objective, timeHorizon, riskTolerance, liquidityNeed, referenceCurrency });
    setStep(3);
  };

  return (
    <div className="max-w-xl mx-auto w-full space-y-6 px-4">
      <div className="space-y-1">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">Paso 2 de 3</p>
        <h2 className="text-2xl font-bold text-slate-900">Objetivo y parámetros</h2>
        <p className="text-sm text-slate-500">Definí tu objetivo de inversión y las condiciones que lo rodean.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label>Objetivo principal</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {OBJECTIVES.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setObjective(key)}
                className={clsx(
                  'text-left px-3 py-2.5 rounded-lg border text-sm transition-all',
                  objective === key
                    ? 'border-slate-900 bg-slate-900 text-white font-medium'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Plazo de inversión</Label>
            <Select value={timeHorizon} onValueChange={(v) => { if (v) setTimeHorizon(v as TimeHorizon); }}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {HORIZONS.map(([key, label]) => (
                  <SelectItem key={key} value={key}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Tolerancia a pérdidas</Label>
            <Select value={riskTolerance} onValueChange={(v) => { if (v) setRiskTolerance(v as RiskTolerance); }}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Baja</SelectItem>
                <SelectItem value="medium">Media</SelectItem>
                <SelectItem value="high">Alta</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Necesidad de liquidez</Label>
            <Select value={liquidityNeed} onValueChange={(v) => { if (v) setLiquidityNeed(v as LiquidityNeed); }}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="high">Alta</SelectItem>
                <SelectItem value="medium">Media</SelectItem>
                <SelectItem value="low">Baja</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Moneda de referencia</Label>
            <Select value={referenceCurrency} onValueChange={(v) => { if (v) setReferenceCurrency(v as ReferenceCurrency); }}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="ars">Pesos (ARS)</SelectItem>
                <SelectItem value="usd">Dólares (USD)</SelectItem>
                <SelectItem value="mixed">Mixta</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(1)}>
            Volver
          </Button>
          <Button type="submit" className="flex-1" size="lg">
            Continuar
          </Button>
        </div>
      </form>
    </div>
  );
}
