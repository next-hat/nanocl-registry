/** A stack of versioned manifests, annotated with the selected Nanocl API. */
export function StatefileStack({ version }: { version: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 510 228"
      fill="none"
      className="hidden w-full max-w-lg justify-self-end font-mono text-xs text-primary md:block"
    >
      <defs>
        <pattern
          id="registry-grid"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="8" cy="8" r="1" className="fill-muted-foreground/30" />
        </pattern>
        <path id="manifest-sheet" d="M118 82 276 10l120 60-158 72Z" />
      </defs>
      <rect x="36" y="12" width="430" height="204" fill="url(#registry-grid)" />
      <g className="fill-background stroke-muted-foreground">
        <use href="#manifest-sheet" y="72" />
        <use href="#manifest-sheet" y="48" />
        <use href="#manifest-sheet" y="24" />
      </g>
      <g stroke="currentColor">
        <path d="M118 82v72M396 70v72M238 142v72" strokeDasharray="3 4" />
        <use href="#manifest-sheet" className="fill-background" />
        <use href="#manifest-sheet" className="fill-primary/10" />
        <path d="M137 91 295 19" />
        <path
          d="M161 84l58-26m-47 32 19-9m-8 15 78-36m-60 39 15-7m8-4 54-24m-66 40 36-16m-25 22 17-8m-6 14 35-16"
          strokeWidth="3"
        />
        <path d="M275 41l37-17h78M129 133l-38 17H4" />
      </g>
      <g fill="currentColor">
        <circle cx="275" cy="41" r="3" />
        <circle cx="129" cy="133" r="3" />
        <text x="396" y="28">
          Statefile.yml
        </text>
      </g>
      <text x="4" y="139" className="fill-muted-foreground">
        ApiVersion
      </text>
      <text x="4" y="170" className="fill-foreground">
        {version}
      </text>
    </svg>
  )
}
