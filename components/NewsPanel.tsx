'use client';

import type { NewsItem } from '@/types/marketData';
import { clsx } from 'clsx';
import { Newspaper } from 'lucide-react';

interface NewsPanelProps {
  news: NewsItem[];
}

const SENTIMENT_BADGE: Record<NewsItem['sentiment'], string> = {
  positive: 'bg-green-100 text-green-700',
  negative: 'bg-red-100 text-red-700',
  neutral: 'bg-slate-100 text-slate-600',
  mixed: 'bg-yellow-100 text-yellow-700',
};

const SENTIMENT_LABELS = {
  positive: 'Positivo',
  negative: 'Negativo',
  neutral: 'Neutral',
  mixed: 'Mixto',
};

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return iso;
  }
}

export function NewsPanel({ news }: NewsPanelProps) {
  if (!news.length) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Newspaper className="h-4 w-4 text-slate-500" />
        <h3 className="text-base font-semibold text-slate-900">Noticias relevantes</h3>
      </div>
      <div className="space-y-2">
        {news.slice(0, 5).map((item, i) => (
          <div key={i} className="p-3 rounded-lg border border-slate-200 bg-white space-y-1.5">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-medium text-slate-800 leading-snug">{item.title}</p>
              <span className={clsx('text-xs px-2 py-0.5 rounded-full shrink-0 font-medium', SENTIMENT_BADGE[item.sentiment])}>
                {SENTIMENT_LABELS[item.sentiment]}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{item.summary}</p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>{item.source}</span>
              <span>·</span>
              <span>{formatDate(item.publishedAt)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
