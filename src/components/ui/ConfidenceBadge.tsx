import React from 'react';

interface ConfidenceBadgeProps {
  level: 'high' | 'medium' | 'low';
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({ level }) => {
  const styles = {
    high: 'bg-gold/10 text-gold border-gold-border/30',
    medium: 'bg-muted-foreground/10 text-muted-foreground border-border',
    low: 'bg-subtle-foreground/10 text-subtle-foreground border-border'
  };

  return (
    <span className={`text-eyebrow !text-[0.6875rem] px-2 py-0.5 rounded-[var(--radius-control)] border ${styles[level]}`}>
      {level.charAt(0).toUpperCase() + level.slice(1)}e zekerheid
    </span>
  );
};

