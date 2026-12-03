/** Isometric stacked layers from the Tech Stack screen. */
export function StackIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 70 400 380" className={className} aria-hidden="true" focusable="false">
      <g>
        <polygon points="80,350 200,410 200,440 80,380" className="fill-surface" />
        <polygon points="200,410 320,350 320,380 200,440" className="fill-border" />
        <polygon points="200,290 320,350 200,410 80,350" className="fill-background stroke-input" />
      </g>
      <g>
        <polygon points="80,270 200,330 200,360 80,300" className="fill-surface" />
        <polygon points="200,330 320,270 320,300 200,360" className="fill-border" />
        <polygon points="200,210 320,270 200,330 80,270" className="fill-background stroke-input" />
      </g>
      <g>
        <polygon points="80,190 200,250 200,280 80,220" fill="#1f1f1f" />
        <polygon points="200,250 320,190 320,220 200,280" fill="#2a2a2a" />
        <polygon points="200,130 320,190 200,250 80,190" fill="#525252" />
      </g>
      <g>
        <polygon points="110,125 200,170 200,215 110,170" className="fill-surface" />
        <polygon points="200,170 290,125 290,170 200,215" className="fill-border" />
        <polygon points="200,80 290,125 200,170 110,125" className="fill-background stroke-input" />
      </g>
    </svg>
  );
}
