'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { UserProfile, InvestmentIdea } from '@/types/userProfile';
import type { InvestmentRecommendation } from '@/types/recommendation';

export type WizardStep = 0 | 1 | 2 | 3 | 4 | 5;

interface WizardState {
  step: WizardStep;
  profile: Partial<UserProfile>;
  idea: Partial<InvestmentIdea>;
  recommendation: InvestmentRecommendation | null;
  loading: boolean;
  error: string | null;
}

interface WizardContextValue extends WizardState {
  setStep: (step: WizardStep) => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  updateIdea: (data: Partial<InvestmentIdea>) => void;
  submitAnalysis: () => Promise<void>;
  reset: () => void;
}

const initial: WizardState = {
  step: 0,
  profile: {},
  idea: {},
  recommendation: null,
  loading: false,
  error: null,
};

const WizardContext = createContext<WizardContextValue | null>(null);

export function WizardProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WizardState>(initial);

  const setStep = useCallback((step: WizardStep) => {
    setState((s) => ({ ...s, step }));
  }, []);

  const updateProfile = useCallback((data: Partial<UserProfile>) => {
    setState((s) => ({ ...s, profile: { ...s.profile, ...data } }));
  }, []);

  const updateIdea = useCallback((data: Partial<InvestmentIdea>) => {
    setState((s) => ({ ...s, idea: { ...s.idea, ...data } }));
  }, []);

  const submitAnalysis = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null, step: 4 }));
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: state.profile, idea: state.idea }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Error desconocido' }));
        throw new Error(err.error ?? 'Error al procesar el análisis');
      }

      const recommendation: InvestmentRecommendation = await res.json();
      setState((s) => ({ ...s, recommendation, loading: false, step: 5 }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error inesperado';
      setState((s) => ({ ...s, loading: false, error: message, step: 3 }));
    }
  }, [state.profile, state.idea]);

  const reset = useCallback(() => {
    setState(initial);
  }, []);

  return (
    <WizardContext.Provider
      value={{ ...state, setStep, updateProfile, updateIdea, submitAnalysis, reset }}
    >
      {children}
    </WizardContext.Provider>
  );
}

export function useWizard() {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error('useWizard must be used within WizardProvider');
  return ctx;
}
