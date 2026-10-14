/** Klein lusteken voor de doorlopende stappen Meten en Bijsturen (decoratief: de tekst ernaast zegt het al). */
export function LoopMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M15.5 7.5A6 6 0 0 0 4.6 6.2" strokeLinecap="round" />
      <path d="M4.5 12.5a6 6 0 0 0 10.9 1.3" strokeLinecap="round" />
      <path d="M4.2 3.2v3.3h3.3M15.8 16.8v-3.3h-3.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
