import { useState } from 'react'
import { Activity, Cpu, HardDrive, LayoutGrid, List, MemoryStick, ShieldCheck } from 'lucide-react'
import type { SiteTheme } from '@/theme'

type MockNode = {
  flag: string
  name: string
  group: string
  online: boolean
  cpu: number
  mem: number
  memDetail: string
  disk: number
  diskDetail: string
  up: string
  down: string
  uptime: string
  price: string
  daysLeft: number
}

const NODES: MockNode[] = [
  {
    flag: '🇯🇵',
    name: 'tokyo-edge-01',
    group: 'prod',
    online: true,
    cpu: 24.8,
    mem: 54.2,
    memDetail: '4.3 / 8 GiB',
    disk: 38.4,
    diskDetail: '46 / 120 GiB',
    up: '48.2 MB/s',
    down: '112.4 MB/s',
    uptime: '42d 11h',
    price: '$12/mo',
    daysLeft: 21,
  },
  {
    flag: '🇸🇬',
    name: 'sg-core-02',
    group: 'prod',
    online: true,
    cpu: 68.5,
    mem: 71.0,
    memDetail: '11.4 / 16 GiB',
    disk: 52.1,
    diskDetail: '125 / 240 GiB',
    up: '92.6 MB/s',
    down: '164.0 MB/s',
    uptime: '68d 04h',
    price: '$18/mo',
    daysLeft: 14,
  },
  {
    flag: '🇩🇪',
    name: 'fra-relay-03',
    group: 'relay',
    online: true,
    cpu: 18.2,
    mem: 34.6,
    memDetail: '2.8 / 8 GiB',
    disk: 29.0,
    diskDetail: '35 / 120 GiB',
    up: '31.4 MB/s',
    down: '54.8 MB/s',
    uptime: '19d 07h',
    price: '€9/mo',
    daysLeft: 53,
  },
  {
    flag: '🇺🇸',
    name: 'lax-backup-04',
    group: 'backup',
    online: true,
    cpu: 11.4,
    mem: 28.9,
    memDetail: '1.2 / 4 GiB',
    disk: 74.5,
    diskDetail: '372 / 500 GiB',
    up: '14.8 MB/s',
    down: '28.1 MB/s',
    uptime: '91d 22h',
    price: '$5/mo',
    daysLeft: 118,
  },
]

const PALETTE: Record<
  SiteTheme,
  {
    bg: string
    card: string
    subtle: string
    fg: string
    muted: string
    line: string
    primary: string
    emerald: string
    amber: string
    violet: string
  }
> = {
  obsidian: {
    bg: '#090b10',
    card: '#10141d',
    subtle: '#151b27',
    fg: '#f1f5f9',
    muted: '#8b96ab',
    line: '#1e2636',
    primary: '#3b82f6',
    emerald: '#10b981',
    amber: '#f59e0b',
    violet: '#a855f7',
  },
  paper: {
    bg: '#f6f5f1',
    card: '#ffffff',
    subtle: '#eeede7',
    fg: '#14171f',
    muted: '#5e6675',
    line: '#e2e0d6',
    primary: '#2563eb',
    emerald: '#059669',
    amber: '#d97706',
    violet: '#7c3aed',
  },
  radar: {
    bg: '#05090d',
    card: '#0a121b',
    subtle: '#0f1c28',
    fg: '#e6f4f8',
    muted: '#7a9eb3',
    line: '#152838',
    primary: '#06b6d4',
    emerald: '#00e5a0',
    amber: '#ffb020',
    violet: '#38bdf8',
  },
}

function barTone(value: number, fallback: string, amber: string) {
  if (value >= 70) return amber
  return fallback
}

export function LiveDashboardPreview({
  theme,
  compact = false,
  interactiveView = false,
}: {
  theme: SiteTheme
  compact?: boolean
  interactiveView?: boolean
}) {
  const [view, setView] = useState<'grid' | 'table'>('grid')
  const p = PALETTE[theme]
  const visibleNodes = compact ? NODES.slice(0, 2) : NODES

  return (
    <div
      className="select-none transition-colors duration-200"
      style={{ backgroundColor: p.bg, color: p.fg }}
    >
      {/* Top mini navbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5"
        style={{ borderBottom: `1px solid ${p.line}` }}
      >
        <div className="flex items-center gap-2">
          <span
            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-white"
            style={{ backgroundColor: p.primary }}
          >
            <Activity size={13} />
          </span>
          <span className="text-xs font-semibold tracking-tight">wait-monitor</span>
          <span
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium"
            style={{
              backgroundColor: `${p.emerald}1a`,
              color: p.emerald,
              border: `1px solid ${p.emerald}40`,
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.emerald }} />
            Live
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
            style={{
              backgroundColor: `${p.emerald}14`,
              color: p.emerald,
              border: `1px solid ${p.emerald}33`,
            }}
          >
            <ShieldCheck size={11} />
            所有服务正常
          </span>
          {interactiveView ? (
            <div
              className="inline-flex items-center rounded-md p-0.5"
              style={{ backgroundColor: p.subtle, border: `1px solid ${p.line}` }}
            >
              <button
                type="button"
                onClick={() => setView('grid')}
                className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-medium transition-colors"
                style={{
                  backgroundColor: view === 'grid' ? p.card : 'transparent',
                  color: view === 'grid' ? p.fg : p.muted,
                }}
              >
                <LayoutGrid size={11} />
                卡片
              </button>
              <button
                type="button"
                onClick={() => setView('table')}
                className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-medium transition-colors"
                style={{
                  backgroundColor: view === 'table' ? p.card : 'transparent',
                  color: view === 'table' ? p.fg : p.muted,
                }}
              >
                <List size={11} />
                表格
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Telemetry KPI Strip */}
      <div className="grid grid-cols-2 gap-2 px-4 pt-3 sm:grid-cols-4">
        {[
          { label: '在线节点', value: '4 / 4', sub: '100%', accent: p.emerald },
          { label: '活跃地区', value: '4', sub: 'JP·SG·DE·US', accent: p.violet },
          { label: '实时网速', value: '↑187 / ↓359 MB/s', accent: p.primary },
          { label: '累计流量', value: '↑4.8 / ↓11.2 TB', accent: p.amber },
        ].map((tile) => (
          <div
            key={tile.label}
            className="rounded-lg px-2.5 py-2"
            style={{ backgroundColor: p.card, border: `1px solid ${p.line}` }}
          >
            <div className="text-[10px]" style={{ color: p.muted }}>
              {tile.label}
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-1">
              <span className="truncate font-mono text-[11px] font-semibold tabular-nums">
                {tile.value}
              </span>
              {tile.sub ? (
                <span className="font-mono text-[9px]" style={{ color: tile.accent }}>
                  {tile.sub}
                </span>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      {/* Nodes Grid or Table */}
      <div className="p-4">
        {view === 'grid' ? (
          <div className={`grid gap-2.5 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
            {visibleNodes.map((n) => (
              <div
                key={n.name}
                className="overflow-hidden rounded-xl"
                style={{ backgroundColor: p.card, border: `1px solid ${p.line}` }}
              >
                <div
                  className="h-[2px] w-full"
                  style={{
                    background: `linear-gradient(90deg, ${p.emerald}, ${p.primary})`,
                  }}
                />
                <div className="p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.emerald }} />
                      <span className="text-sm">{n.flag}</span>
                      <span className="truncate text-xs font-semibold">{n.name}</span>
                    </div>
                    <span
                      className="rounded px-1.5 py-0.5 font-mono text-[9px]"
                      style={{ backgroundColor: p.subtle, color: p.muted }}
                    >
                      {n.group}
                    </span>
                  </div>

                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {[
                      { icon: Cpu, label: 'CPU', val: n.cpu, color: barTone(n.cpu, p.primary, p.amber) },
                      { icon: MemoryStick, label: 'MEM', val: n.mem, color: barTone(n.mem, p.violet, p.amber) },
                      { icon: HardDrive, label: 'DISK', val: n.disk, color: barTone(n.disk, p.emerald, p.amber) },
                    ].map((m) => (
                      <div key={m.label}>
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="inline-flex items-center gap-0.5" style={{ color: p.muted }}>
                            <m.icon size={9} />
                            {m.label}
                          </span>
                          <span className="font-mono font-semibold tabular-nums">{m.val.toFixed(0)}%</span>
                        </div>
                        <div
                          className="mt-1 h-1 overflow-hidden rounded-full"
                          style={{ backgroundColor: p.subtle }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${m.val}%`, backgroundColor: m.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    className="mt-2.5 flex items-center justify-between pt-2 font-mono text-[10px]"
                    style={{ borderTop: `1px solid ${p.line}` }}
                  >
                    <span>
                      <span style={{ color: p.emerald }}>↑ {n.up}</span>
                      <span className="mx-1" style={{ color: p.muted }}>
                        ·
                      </span>
                      <span style={{ color: p.primary }}>↓ {n.down}</span>
                    </span>
                    <span style={{ color: p.muted }}>
                      {n.price} · {n.daysLeft}d
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            className="overflow-x-auto rounded-xl"
            style={{ backgroundColor: p.card, border: `1px solid ${p.line}` }}
          >
            <table className="w-full min-w-[540px] border-collapse text-left font-mono text-[11px]">
              <thead>
                <tr style={{ backgroundColor: p.subtle, color: p.muted }}>
                  <th className="px-3 py-2 font-sans text-[10px] font-semibold">节点</th>
                  <th className="px-3 py-2">CPU</th>
                  <th className="px-3 py-2">MEM</th>
                  <th className="px-3 py-2">DISK</th>
                  <th className="px-3 py-2">实时网速</th>
                  <th className="px-3 py-2">运行时长</th>
                </tr>
              </thead>
              <tbody>
                {visibleNodes.map((n) => (
                  <tr key={n.name} style={{ borderTop: `1px solid ${p.line}` }}>
                    <td className="px-3 py-2 font-sans font-semibold">
                      <span className="mr-1.5">{n.flag}</span>
                      {n.name}
                    </td>
                    <td className="px-3 py-2 tabular-nums">{n.cpu.toFixed(1)}%</td>
                    <td className="px-3 py-2 tabular-nums">{n.memDetail}</td>
                    <td className="px-3 py-2 tabular-nums">{n.diskDetail}</td>
                    <td className="px-3 py-2 tabular-nums">
                      <span style={{ color: p.emerald }}>↑{n.up}</span>{' '}
                      <span style={{ color: p.primary }}>↓{n.down}</span>
                    </td>
                    <td className="px-3 py-2 tabular-nums" style={{ color: p.muted }}>
                      {n.uptime}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
