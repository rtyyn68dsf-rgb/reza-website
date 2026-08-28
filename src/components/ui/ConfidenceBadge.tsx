import React from 'react';

interface ConfidenceBadgeProps {
  level: 'high' | 'medium' | 'low';
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({ level }) => {
  const styles = {
    high: 'bg-gold/10 text-gold border-gold/20',
    medium: 'bg-subtle-foreground/10 text-subtle-foreground border-subtle-foreground/20',
    low: 'bg-muted-foreground/10 text-muted-foreground border-muted-foreground/20'
  };

  return (
    <span className={`text-protocol px-2 py-0.5 rounded border ${styles[level]}`}>
      {level.charAt(0).toUpperCase() + level.slice(1)}e zekerheid
    </span>
  );
};
