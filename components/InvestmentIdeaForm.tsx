'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useWizard } from '@/context/WizardContext';
import type { IdeaSource } from '@/types/userProfile';
import { IDEA_SOURCE_LABELS } from '@/types/userProfile';
import { clsx } from 'clsx';
import { Lightbulb, Compass } from 'lucide-react';

const SOURCES = Object.entries(IDEA_SOURCE_LABELS) as [IdeaSource, string][];

export function InvestmentIdeaForm() {
  const { updateIdea, setStep, submitAnalysis } = useWizard();
  const [mode, setMode] = useState<'suggest' | 'evaluate'>('suggest');
  const [assetName, setAssetName] = useState('');
  const [ticker, setTicker] = useState('');
  const [reason, setReason] = useState('');
  const [ideaSource, setIdeaSource] = useState<IdeaSource>('own_analysis');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'suggest') {
      updateIdea({ mode: 'suggest' });
    } else {
      updateIdea({ mode: 'evaluate', assetName, ticker, reason, ideaSource });
    }
    await submitAnalysis();
  };

  return (
    <div className="max-w-xl mx-auto w-full space-y-6 px-4">
      <div className="space-y-1">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">Paso 3 de 3</p>
        <h2 className="text-2xl font-bold text-slate-900">¿Qué querés analizar?</h2>
        <p className="text-sm text-slate-500">Podés pedir una estrategia general o evaluar un activo específico.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: 'suggest', icon: Compass, label: 'Sugerirme una estrategia', desc: 'Recomendación general basada en tu perfil' },
            { value: 'evaluate', icon: Lightbulb, label: 'Evaluar un activo', desc: 'Analizo si conviene para tu objetivo' },
          ].map(({ value, icon: Icon, label, desc }) => (
            <button
              key={value}
              type="button"
              onClick={() => setMode(value as 'suggest' | 'evaluate')}
              className={clsx(
                'flex flex-col gap-2 p-4 rounded-xl border text-left transition-all',
                mode === value
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-semibold text-sm">{label}</span>
              <span className={clsx('text-xs', mode === value ? 'text-slate-300' : 'text-slate-500')}>{desc}</span>
            </button>
          ))}
        </div>

        {mode === 'evaluate' && (
          <div className="space-y-4 border border-slate-200 rounded-xl p-4 bg-slate-50">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assetName">Nombre del activo</Label>
                <Input
                  id="assetName"
                  placeholder="Ej: Nvidia, Bitcoin, YPF"
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ticker">Ticker (opcional)</Label>
                <Input
                  id="ticker"
                  placeholder="Ej: NVDA, BTC, YPFD"
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">¿Por qué lo estás considerando?</Label>
              <Input
                id="reason"
                placeholder="Ej: Vi que subió mucho este mes y quiero aprovechar"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
              <p className="text-xs text-slate-400">Tu respuesta ayuda a evaluar si la decisión está bien fundamentada.</p>
            </div>

            <div className="space-y-2">
              <Label>¿De dónde surgió la idea?</Label>
              <Select value={ideaSource} onValueChange={(v) => { if (v) setIdeaSource(v as IdeaSource); }}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {SOURCES.map(([key, label]) => (
                    <SelectItem key={key} value={key}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(2)}>
            Volver
          </Button>
          <Button
            type="submit"
            className="flex-1"
            size="lg"
            disabled={mode === 'evaluate' && !assetName && !ticker}
          >
            Analizar
          </Button>
        </div>
      </form>
    </div>
  );
}
