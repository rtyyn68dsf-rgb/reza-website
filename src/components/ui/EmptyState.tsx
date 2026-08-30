import React from 'react';

interface EmptyStateProps {
  title: string;
  message: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title, message, action }) => (
  <div className="flex flex-col items-center justify-center p-12 text-center border border-border rounded-[var(--radius-surface)] bg-surface">
    <h3 className="text-lg font-medium text-foreground mb-2">{title}</h3>
    <p className="text-muted-foreground mb-6 max-w-sm">{message}</p>
    {action}
  </div>
);

