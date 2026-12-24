export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-foreground/90 uppercase">
      <span aria-hidden="true" className="h-0.5 w-8 bg-primary" />
      {children}
    </p>
  )
}

export function VnuMark({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-1.5 ${className}`}>
  <span className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full ring-1 ring-primary/60">
  <img
  src="/images/logo-ul.jpg"
  alt="Logo Trường Đại học Luật – ĐHQGHN (VNU-UL)"
  className="size-full scale-150 object-cover"
  />
  </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-base font-bold text-foreground">VNU</span>
        <span className="font-[family-name:var(--font-space-grotesk)] text-[7px] tracking-wider text-primary/80">UNIVERSITY OF LAW</span>
      </span>
    </span>
  )
}

export function PortraitPlaceholder({ label = 'Ảnh chân dung' }: { label?: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-secondary/60 text-center">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-1/3 max-w-28 text-primary/40" fill="currentColor">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
      </svg>
      <span className="px-4 text-xs tracking-wide text-muted-foreground">{label}</span>
    </div>
  )
}
