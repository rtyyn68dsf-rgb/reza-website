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
    <div className="p-8 border border-border bg-surface rounded-lg grain-overlay space-y-6">
      <header>
        <h3 className="text-protocol text-gold mb-2">Demo: Maaltijdbriefing</h3>
        <p className="text-sm text-muted-foreground">
          Upload een foto om te zien hoe de AI componenten en patronen analyseert. 
          Dit is een demo: géén persoonlijk advies en géén diagnose.
        </p>
      </header>
      
      {loading ? (
        <LoadingState message="Analyseert maaltijd..." />
      ) : error ? (
        <div className="p-4 border border-error text-error rounded text-sm text-center">{error}</div>
      ) : data ? (
        <div className="space-y-6">
          <section className="space-y-4">
            {data.componenten.map((comp, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-background rounded border border-border">
                <span className="text-sm font-medium">{comp.label}</span>
                <ConfidenceBadge level={comp.zekerheid} />
              </div>
            ))}
          </section>
          {data.coachVraag && (
            <div className="p-4 bg-surface-tint border-l-2 border-gold rounded-r text-sm">
                <p className="font-medium text-gold mb-1">Vraag van je coach:</p>
                <p className="text-muted-foreground">{data.coachVraag}</p>
            </div>
          )}
        </div>
      ) : (
        <label className="block border-2 border-dashed border-border rounded p-12 text-center hover:border-gold interactive-motion cursor-pointer">
          <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
          <span className="text-subtle-foreground font-medium">Klik om maaltijdfoto te uploaden</span>
        </label>
      )}

      <PrivacyNotice message="Geen medische diagnose. De analyse is een voorstel, geen vervanging voor een voedingsdeskundige." />
    </div>
  );
};
