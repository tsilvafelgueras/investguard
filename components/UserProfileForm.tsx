'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useWizard } from '@/context/WizardContext';
import type { ExperienceLevel } from '@/types/userProfile';

const AGE_RANGES = ['18-24', '25-30', '31-40', '41-50', 'Más de 50'];

export function UserProfileForm() {
  const { updateProfile, setStep } = useWizard();
  const [ageRange, setAgeRange] = useState('25-30');
  const [experience, setExperience] = useState<ExperienceLevel>('beginner');
  const [availableAmount, setAvailableAmount] = useState('');
  const [monthlyContribution, setMonthlyContribution] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      ageRange,
      experience,
      availableAmount: parseFloat(availableAmount) || 0,
      monthlyContribution: parseFloat(monthlyContribution) || 0,
    });
    setStep(2);
  };

  return (
    <div className="max-w-xl mx-auto w-full space-y-6 px-4">
      <div className="space-y-1">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">Paso 1 de 3</p>
        <h2 className="text-2xl font-bold text-slate-900">Tu perfil financiero</h2>
        <p className="text-sm text-slate-500">Esta información nos permite calibrar el análisis a tu situación.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="age">Rango de edad</Label>
            <Select value={ageRange} onValueChange={(v) => { if (v) setAgeRange(v); }}>
              <SelectTrigger id="age">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {AGE_RANGES.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="experience">Nivel de experiencia</Label>
            <Select value={experience} onValueChange={(v) => { if (v) setExperience(v as ExperienceLevel); }}>
              <SelectTrigger id="experience">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Principiante</SelectItem>
                <SelectItem value="intermediate">Intermedio</SelectItem>
                <SelectItem value="advanced">Avanzado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">Capital disponible para invertir (ARS)</Label>
          <Input
            id="amount"
            type="number"
            min="0"
            placeholder="Ej: 500000"
            value={availableAmount}
            onChange={(e) => setAvailableAmount(e.target.value)}
            required
          />
          <p className="text-xs text-slate-400">Ingresá el monto aproximado en pesos argentinos.</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="monthly">Aporte mensual estimado (ARS, opcional)</Label>
          <Input
            id="monthly"
            type="number"
            min="0"
            placeholder="Ej: 100000"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(e.target.value)}
          />
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={!availableAmount}>
          Continuar
        </Button>
      </form>
    </div>
  );
}
