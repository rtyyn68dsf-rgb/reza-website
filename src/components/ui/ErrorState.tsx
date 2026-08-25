import React from 'react';

interface ErrorStateProps {
  title: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ title, message, onRetry }) => (
  <div className="p-8 border border-error bg-error/10 rounded-lg text-center">
    <h3 className="text-lg font-medium text-error mb-2">{title}</h3>
    <p className="text-muted-foreground mb-6">{message}</p>
    {onRetry && (
      <button 
        onClick={onRetry}
        className="text-gold font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-gold rounded px-2"
      >
        Probeer opnieuw
      </button>
    )}
  </div>
);
