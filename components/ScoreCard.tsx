'use client';

import { Progress } from '@/components/ui/progress';
import { clsx } from 'clsx';

interface ScoreCardProps {
  label: string;
  score: number;
  description?: string;
  invert?: boolean;
}

function getColor(score: number, invert: boolean) {
  const effective = invert ? 100 - score : score;
  if (effective >= 65) return 'text-green-700';
  if (effective >= 40) return 'text-yellow-700';
  return 'text-red-700';
}

function getProgressColor(score: number, invert: boolean) {
  const effective = invert ? 100 - score : score;
  if (effective >= 65) return 'bg-green-500';
  if (effective >= 40) return 'bg-yellow-500';
  return 'bg-red-500';
}

function getRiskColor(score: number) {
  if (score >= 65) return 'text-red-700';
  if (score >= 40) return 'text-yellow-700';
  return 'text-green-700';
}

function getRiskProgressColor(score: number) {
  if (score >= 65) return 'bg-red-500';
  if (score >= 40) return 'bg-yellow-500';
  return 'bg-green-500';
}

export function ScoreCard({ label, score, description, invert = false }: ScoreCardProps) {
  const colorClass = invert ? getRiskColor(score) : getColor(score, false);
  const progressColorClass = invert ? getRiskProgressColor(score) : getProgressColor(score, false);

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        <span className={clsx('text-2xl font-bold', colorClass)}>{score}</span>
      </div>
      <div className="relative h-2 w-full rounded-full bg-slate-100 overflow-hidden">
        <div
          className={clsx('h-full rounded-full transition-all duration-500', progressColorClass)}
          style={{ width: `${score}%` }}
        />
      </div>
      {description && (
        <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
