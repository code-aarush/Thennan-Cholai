interface DemoWatermarkProps {
  className?: string;
}

export function DemoWatermark({ className = '' }: DemoWatermarkProps) {
  return (
    <div
      aria-label="Demonstration proof mark: Demo for Thennan Cholai"
      className={`pointer-events-none select-none opacity-35 ${className}`.trim()}
      style={{ color: '#AAA69C' }}
    >
      <div className="inline-flex flex-col items-end text-right">
        <div className="mb-1 flex items-center gap-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 64 16"
            className="h-3 w-12"
            fill="none"
          >
            <path
              d="M2 12 C20 3, 42 3, 62 10"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="h-3.5 w-3.5"
            fill="none"
          >
            <path
              d="M17 3 C11 3, 5 7, 3 17 C13 15, 17 9, 17 3 Z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M3 17 L13 7"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.32em] sm:text-[10px]">
          DEMO FOR
        </span>
        <span className="mt-0.5 font-display text-xs font-semibold uppercase tracking-[0.26em] sm:text-sm">
          THENNAN CHOLAI
        </span>
      </div>
    </div>
  );
}

