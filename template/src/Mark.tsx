/** Placeholder interlocking "knot" logo mark — swap for your own brand mark. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round">
        <rect x="6" y="14" width="20" height="20" rx="4" transform="rotate(45 16 24)" />
        <rect x="22" y="14" width="20" height="20" rx="4" transform="rotate(45 32 24)" />
      </g>
    </svg>
  );
}
