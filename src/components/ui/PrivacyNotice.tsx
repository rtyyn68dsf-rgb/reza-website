import React from 'react';

interface PrivacyNoticeProps {
  message: string;
}

export const PrivacyNotice: React.FC<PrivacyNoticeProps> = ({ message }) => (
  <div className="p-4 border-l border-gold/40 bg-surface/60 rounded-r-[var(--radius-surface)] text-sm text-muted-foreground">
    {message}
  </div>
);

