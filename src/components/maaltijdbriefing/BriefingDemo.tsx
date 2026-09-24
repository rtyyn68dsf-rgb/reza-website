import React from 'react';
import { LoadingState } from '@/components/ui/LoadingState';
import { ConfidenceBadge } from '@/components/ui/ConfidenceBadge';
import { PrivacyNotice } from '@/components/ui/PrivacyNotice';

interface BriefingDemoProps {
  onUpload: (file: File) => void;
  loading?: boolean;
  error?: string | null;
  data?: { 
    componenten: { label: string; zekerheid: 'high' | 'medium' | 'low' }[]; 
    coachVraag?: string 
  } | null;
}

export const BriefingDemo: React.FC<BriefingDemoProps> = ({ onUpload, loading, error, data }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  return (
    <div className="p-6 sm:p-8 border border-border bg-surface rounded-[var(--radius-surface)] space-y-6">
      <header>
        <p className="text-eyebrow text-gold mb-2">Demo: Maaltijdbriefing</p>
        <p className="text-sm text-muted-foreground">
          Upload een foto om te zien hoe componenten en patronen worden geanalyseerd. 
          Dit is een demonstratie: géén persoonlijk advies en géén medische diagnose.
        </p>
      </header>
      
      {loading ? (
        <LoadingState message="Analyseert maaltijd…" />
      ) : error ? (
        <div className="p-4 border border-error/30 bg-surface text-error rounded-[var(--radius-control)] text-sm text-center">{error}</div>
      ) : data ? (
        <div className="space-y-6">
          <section className="space-y-3">
            {data.componenten.map((comp, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-background rounded-[var(--radius-control)] border border-border">
                <span className="text-sm font-medium text-foreground">{comp.label}</span>
                <ConfidenceBadge level={comp.zekerheid} />
              </div>
            ))}
          </section>
          {data.coachVraag && (
            <div className="p-4 bg-background/60 border-l border-gold rounded-r-[var(--radius-control)] text-sm">
                <p className="font-medium text-gold mb-1">Vraag van uw coach:</p>
                <p className="text-muted-foreground">{data.coachVraag}</p>
            </div>
          )}
        </div>
      ) : (
        <label className="block border border-dashed border-border rounded-[var(--radius-surface)] p-10 text-center hover:border-gold-hairline interactive-motion cursor-pointer">
          <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
          <span className="text-sm text-subtle-foreground font-medium">Klik om maaltijdfoto te uploaden</span>
        </label>
      )}

      <PrivacyNotice message="Geen medische diagnose. De analyse is een voorstel, geen vervanging voor een voedingsdeskundige of arts." />
    </div>
  );
};

