type IconProps = { className?: string };

export function IconWeb({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect x="4" y="6" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 11h24" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconSupport({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M6 24V12l10-6 10 6v12l-10 6-10-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 18l4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconRepair({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect x="5" y="8" width="22" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="15" r="4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconPackage({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M16 4l12 7v14l-12 7L4 25V11l12-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
