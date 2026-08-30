import React from 'react';

interface ActionCardProps {
  title: string;
  subtitle: string;
  action: React.ReactNode;
  statusBadge?: React.ReactNode;
}

export const ActionCard: React.FC<ActionCardProps> = ({ title, subtitle, action, statusBadge }) => (
  <div className="p-6 bg-surface border border-border rounded-[var(--radius-surface)] flex flex-col gap-4">
    <div className="flex justify-between items-start">
      <div>
        <h3 className="font-medium text-foreground mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {statusBadge}
    </div>
    <div className="pt-2">
        {action}
    </div>
  </div>
);

