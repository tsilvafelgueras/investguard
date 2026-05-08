'use client';

import { XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <XCircle className="h-10 w-10 text-red-500" />
      <div className="text-center space-y-2">
        <p className="text-lg font-medium text-slate-800">Ocurrió un error</p>
        <p className="text-sm text-slate-500 max-w-md">{message}</p>
      </div>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="mt-2">
          Intentar de nuevo
        </Button>
      )}
    </div>
  );
}
