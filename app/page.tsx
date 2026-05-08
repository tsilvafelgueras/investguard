'use client';

import { useWizard } from '@/context/WizardContext';
import { DisclaimerBox } from '@/components/DisclaimerBox';
import { HeroSection } from '@/components/HeroSection';
import { UserProfileForm } from '@/components/UserProfileForm';
import { InvestmentGoalForm } from '@/components/InvestmentGoalForm';
import { InvestmentIdeaForm } from '@/components/InvestmentIdeaForm';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { RecommendationPanel } from '@/components/RecommendationPanel';
import { RiskBreakdown } from '@/components/RiskBreakdown';
import { AssetComparisonTable } from '@/components/AssetComparisonTable';
import { MarketContextPanel } from '@/components/MarketContextPanel';
import { NewsPanel } from '@/components/NewsPanel';
import { SourceList } from '@/components/SourceList';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { AlertTriangle, RotateCcw, ArrowLeft } from 'lucide-react';
import { MOCK_NEWS } from '@/lib/data/mockNews';
import type { InvestmentRecommendation } from '@/types/recommendation';

const WARNING_LEVEL_STYLES = {
  info: 'border-blue-200 bg-blue-50 text-blue-800',
  warning: 'border-yellow-200 bg-yellow-50 text-yellow-800',
  critical: 'border-red-200 bg-red-50 text-red-800',
};

function ResultsPage({ recommendation }: { recommendation: InvestmentRecommendation }) {
  const { reset } = useWizard();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Resultado del análisis</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Generado el {new Date(recommendation.generatedAt).toLocaleString('es-AR')}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={reset} className="gap-1.5">
          <RotateCcw className="h-3.5 w-3.5" />
          Analizar otro
        </Button>
      </div>

      <RecommendationPanel recommendation={recommendation} />

      <Separator />

      <RiskBreakdown recommendation={recommendation} />

      {recommendation.warnings.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-slate-900">Alertas</h3>
          <div className="space-y-2">
            {recommendation.warnings.map((w, i) => (
              <div
                key={i}
                className={`flex gap-2 items-start p-3 rounded-lg border text-sm ${WARNING_LEVEL_STYLES[w.level]}`}
              >
                <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                <p>{w.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {recommendation.reasoning.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-slate-900">Razonamiento del análisis</h3>
          <div className="space-y-2 p-4 rounded-xl border border-slate-200 bg-white">
            {recommendation.reasoning.map((r, i) => (
              <div key={i} className="flex gap-2.5 items-start text-sm text-slate-700">
                <span className="shrink-0 mt-0.5 h-5 w-5 rounded-full bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-500">
                  {i + 1}
                </span>
                <p className="leading-relaxed">{r}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 rounded-xl border border-slate-200 bg-slate-900 text-white space-y-2">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Conclusión accionable</h3>
        <p className="text-sm leading-relaxed">{recommendation.actionPlan}</p>
      </div>

      <Separator />

      <AssetComparisonTable alternatives={recommendation.alternatives} />

      <Separator />

      <MarketContextPanel
        dollarData={undefined}
        inflationMonthly={3.2}
        inflationYearly={84.5}
        referenceRate={40}
      />

      <Separator />

      <NewsPanel news={MOCK_NEWS} />

      <Separator />

      <SourceList sources={recommendation.consultedSources} />

      <div className="pb-12 flex justify-center">
        <Button variant="outline" size="lg" onClick={reset} className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Realizar un nuevo análisis
        </Button>
      </div>
    </div>
  );
}

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            i < current ? 'bg-slate-900' : 'bg-slate-200'
          } ${i === current - 1 ? 'w-6' : 'w-3'}`}
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  const { step, recommendation, loading, error, setStep } = useWizard();

  return (
    <main className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <div className="space-y-3">
          {step > 0 && step < 5 && (
            <div className="flex items-center justify-between">
              <button
                onClick={() => setStep((step - 1) as 0 | 1 | 2 | 3 | 4 | 5)}
                className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Volver
              </button>
              <StepIndicator current={step} total={3} />
            </div>
          )}
          <DisclaimerBox />
        </div>

        {step === 0 && <HeroSection />}
        {step === 1 && <UserProfileForm />}
        {step === 2 && <InvestmentGoalForm />}
        {step === 3 && <InvestmentIdeaForm />}
        {step === 4 && <LoadingState />}
        {step === 5 && recommendation && <ResultsPage recommendation={recommendation} />}
        {step === 3 && error && (
          <ErrorState
            message={error}
            onRetry={() => setStep(3)}
          />
        )}
      </div>
    </main>
  );
}
