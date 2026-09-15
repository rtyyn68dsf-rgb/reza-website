export function PerformanceMatrix() {
  return (
    <div className="clinical-panel relative min-h-[31rem] overflow-hidden p-4 shadow-[0_40px_100px_rgb(0_0_0_/_0.24)] sm:p-5">
      <div className="absolute left-[26%] top-[25%] h-56 w-56 rounded-full bg-sage/[0.08] blur-[55px]" aria-hidden="true" />
      <div className="mono-label relative z-10 flex items-center justify-between border-b border-border pb-4 text-subtle-foreground">
        <span>Performance profile</span>
        <span className="text-sage">Live protocol</span>
      </div>

      <div className="relative z-10 mx-auto grid h-[22rem] max-w-[25rem] place-items-center" role="img" aria-label="Prestatiematrix voor kracht, vermogen, herstel, mobiliteit en capaciteit">
        <svg viewBox="0 0 360 320" className="w-[90%] overflow-visible" aria-hidden="true">
          <g fill="none" stroke="rgb(158 168 182 / 15%)" strokeWidth="1">
            <path d="M180 32 319 133 266 297 94 297 41 133Z" />
            <path d="M180 78 273 146 238 255 122 255 87 146Z" />
            <path d="M180 124 228 159 210 214 150 214 132 159Z" />
            <path d="M180 32V214M319 133 150 214M266 297 132 159M94 297 228 159M41 133 210 214" />
          </g>
          <path d="M180 59 284 143 244 269 114 259 73 143Z" fill="rgb(138 154 134 / 17%)" stroke="var(--sage)" strokeWidth="1.5" />
          <g fill="var(--gold)"><circle cx="180" cy="59" r="4"/><circle cx="284" cy="143" r="4"/><circle cx="244" cy="269" r="4"/><circle cx="114" cy="259" r="4"/><circle cx="73" cy="143" r="4"/></g>
        </svg>
        <span className="mono-label absolute left-[44%] top-[3%] text-subtle-foreground">Kracht</span>
        <span className="mono-label absolute right-0 top-[34%] text-subtle-foreground">Vermogen</span>
        <span className="mono-label absolute bottom-[2%] right-[9%] text-subtle-foreground">Herstel</span>
        <span className="mono-label absolute bottom-[2%] left-[2%] text-subtle-foreground">Mobiliteit</span>
        <span className="mono-label absolute left-0 top-[34%] text-subtle-foreground">Capaciteit</span>
      </div>

      <dl className="relative z-10 grid grid-cols-3 items-end gap-4 border-t border-border pt-4">
        <div><dt className="mono-label text-subtle-foreground">Readiness</dt><dd className="mt-2 font-display text-3xl text-foreground">87<small className="text-sm text-subtle-foreground">/100</small></dd></div>
        <div><dt className="mono-label text-subtle-foreground">Adaptatie</dt><dd className="mt-2 font-display text-3xl text-foreground">+12<small className="text-sm text-subtle-foreground">%</small></dd></div>
        <div className="flex h-9 items-end justify-end gap-1" aria-hidden="true">
          {[12, 18, 16, 24, 22, 30, 35].map((height, index) => <i key={height + index} className={index === 6 ? "w-1 rounded-sm bg-gold" : "w-1 rounded-sm bg-sage"} style={{ height }} />)}
        </div>
      </dl>
    </div>
  );
}
