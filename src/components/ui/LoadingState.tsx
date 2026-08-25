import React from 'react';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ message = "Wordt geladen..." }) => (
  <div className="flex flex-col items-center justify-center p-12 text-center">
    <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
    <p className="text-muted-foreground animate-pulse">{message}</p>
  </div>
);
