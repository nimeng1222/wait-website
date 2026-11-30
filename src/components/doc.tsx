import type { ReactNode } from 'react'

export function DocH1({ children }: { children: ReactNode }) {
  return <h1 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">{children}</h1>
}

export function DocLead({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[15px] leading-7 text-muted">{children}</p>
}

export function DocH2({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-10 border-b border-line pb-2 text-lg font-semibold tracking-tight text-fg">
      {children}
    </h2>
  )
}

export function DocH3({ children }: { children: ReactNode }) {
  return <h3 className="mt-6 text-[15px] font-semibold text-fg">{children}</h3>
}

export function DocP({ children }: { children: ReactNode }) {
  return <p className="my-3 text-[15px] leading-7 text-fg/85">{children}</p>
}

export function DocUl({ children }: { children: ReactNode }) {
  return (
    <ul className="my-3 list-disc space-y-1.5 pl-5 text-[15px] leading-7 text-fg/85 marker:text-muted">
      {children}
    </ul>
  )
}

export function DocOl({ children }: { children: ReactNode }) {
  return (
    <ol className="my-3 list-decimal space-y-1.5 pl-5 text-[15px] leading-7 text-fg/85 marker:text-muted">
      {children}
    </ol>
  )
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md border border-line bg-subtle px-1.5 py-0.5 font-mono text-[12.5px] text-inline-code">
      {children}
    </code>
  )
}

export function DocTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-line bg-card">
      <table className="w-full min-w-[34rem] text-left text-sm">
        <thead>
          <tr className="border-b border-line bg-subtle/70">
            {head.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line/70 last:border-0">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-2.5 align-top leading-6 text-fg/85">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function DocNote({ children }: { children: ReactNode }) {
  return (
    <div className="my-4 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm leading-6 text-fg/90">
      {children}
    </div>
  )
}
