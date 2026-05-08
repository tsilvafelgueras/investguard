'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { AlternativeAsset } from '@/types/recommendation';
import { clsx } from 'clsx';

interface AssetComparisonTableProps {
  alternatives: AlternativeAsset[];
}

const RISK_BADGE: Record<AlternativeAsset['risk'], string> = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800',
};

const RISK_LABELS = { low: 'Bajo', medium: 'Medio', high: 'Alto' };
const LIQUIDITY_LABELS = { high: 'Alta', medium: 'Media', low: 'Baja' };
const RETURN_LABELS = { low: 'Bajo', medium: 'Medio', high: 'Alto' };

const MATCH_BADGE: Record<AlternativeAsset['objectiveMatch'], string> = {
  high: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-slate-100 text-slate-600',
};
const MATCH_LABELS = { high: 'Alta', medium: 'Media', low: 'Baja' };

export function AssetComparisonTable({ alternatives }: AssetComparisonTableProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold text-slate-900">Comparativa de alternativas</h3>
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead className="text-xs font-semibold text-slate-600">Instrumento</TableHead>
              <TableHead className="text-xs font-semibold text-slate-600">Riesgo</TableHead>
              <TableHead className="text-xs font-semibold text-slate-600">Liquidez</TableHead>
              <TableHead className="text-xs font-semibold text-slate-600 hidden sm:table-cell">Plazo sugerido</TableHead>
              <TableHead className="text-xs font-semibold text-slate-600 hidden sm:table-cell">Retorno</TableHead>
              <TableHead className="text-xs font-semibold text-slate-600">Adecuación</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alternatives.map((alt) => (
              <TableRow
                key={alt.name}
                className={clsx(
                  'text-sm',
                  alt.objectiveMatch === 'high' && 'bg-green-50/30'
                )}
              >
                <TableCell>
                  <div>
                    <p className="font-medium text-slate-800">{alt.name}</p>
                    <p className="text-xs text-slate-400">{alt.assetType}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', RISK_BADGE[alt.risk])}>
                    {RISK_LABELS[alt.risk]}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-slate-600">{LIQUIDITY_LABELS[alt.liquidity]}</TableCell>
                <TableCell className="text-xs text-slate-600 hidden sm:table-cell">{alt.suggestedHorizon}</TableCell>
                <TableCell className="text-xs text-slate-600 hidden sm:table-cell">{RETURN_LABELS[alt.returnPotential]}</TableCell>
                <TableCell>
                  <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', MATCH_BADGE[alt.objectiveMatch])}>
                    {MATCH_LABELS[alt.objectiveMatch]}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
