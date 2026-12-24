export function GeorgianFlag({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 12" className={className} aria-hidden="true" focusable="false">
      <rect width="16" height="8" fill="#d22730" />
      <rect y="8" width="16" height="4" fill="#009739" />
      <rect width="2.4" height="12" fill="#ffffff" />
      <path
        fill="#d22730"
        d="M1.2 1.2l.8 1.2-.8 1.2-.8-1.2zm0 3.6l.8 1.2-.8 1.2-.8-1.2zm0 3.6l.8 1.2-.8 1.2-.8-1.2z"
      />
    </svg>
  )
}