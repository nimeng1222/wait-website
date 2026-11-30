import type { ReactNode } from 'react'

type BrowserFrameProps = {
  src?: string
  alt?: string
  url?: string
  children?: ReactNode
}

export function BrowserFrame({
  src,
  alt = '',
  url = 'https://status.your-server.example',
  children,
}: BrowserFrameProps) {
  return (
    <div className="ws-frame overflow-hidden rounded-2xl border border-line bg-card">
      <div className="flex items-center justify-between gap-2 border-b border-line bg-subtle/80 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
        </div>
        <span className="hidden rounded-md border border-line bg-bg/80 px-3 py-0.5 font-mono text-[11px] text-muted sm:block">
          {url}
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>
      {children ?? (src ? <img src={src} alt={alt} loading="lazy" className="block w-full" /> : null)}
    </div>
  )
}
