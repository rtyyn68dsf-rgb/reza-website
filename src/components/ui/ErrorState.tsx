import React from 'react';
import { Button } from '@/components/ui/Button';

interface ErrorStateProps {
  title: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ title, message, onRetry }) => (
  <div className="p-8 border border-error/30 bg-surface rounded-[var(--radius-surface)] text-center">
    <h3 className="text-lg font-medium text-error mb-2">{title}</h3>
    <p className="text-muted-foreground mb-6">{message}</p>
    {onRetry && (
      <Button variant="secondary" size="md" onClick={onRetry}>
        Probeer opnieuw
      </Button>
    )}
  </div>
);

