import React from 'react';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ message = "Wordt geladen..." }) => (
  <div className="flex flex-col items-center justify-center p-12 text-center" role="status" aria-live="polite">
    <div className="w-6 h-6 border border-gold border-t-transparent rounded-full animate-spin mb-4" />
    <p className="text-xs text-muted-foreground">{message}</p>
  </div>
);

