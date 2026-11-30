import { CopyButton } from './CopyButton'

export function CodeBlock({ code, title = '终端' }: { code: string; title?: string }) {
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-line bg-code-bg shadow-xs">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-2">
        <span className="truncate font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
          {title}
        </span>
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-[13px] leading-relaxed text-code-fg">
        <code>{code}</code>
      </pre>
    </div>
  )
}
