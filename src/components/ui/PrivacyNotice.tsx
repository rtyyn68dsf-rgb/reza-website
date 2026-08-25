import React from 'react';

interface PrivacyNoticeProps {
  message: string;
}

export const PrivacyNotice: React.FC<PrivacyNoticeProps> = ({ message }) => (
  <div className="p-4 border-l-2 border-subtle-foreground bg-surface-tint rounded-r text-sm text-muted-foreground italic">
    {message}
  </div>
);
