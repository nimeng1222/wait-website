import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type SiteTheme = 'obsidian' | 'paper' | 'radar'

export const SITE_THEMES: readonly {
  id: SiteTheme
  shortLabel: string
  label: string
  swatchBg: string
  swatchDot: string
}[] = [
  { id: 'obsidian', shortLabel: '黑曜', label: '黑曜精密', swatchBg: '#090b10', swatchDot: '#3b82f6' },
  { id: 'paper', shortLabel: '纸墨', label: '极简纸墨', swatchBg: '#f6f5f1', swatchDot: '#2563eb' },
  { id: 'radar', shortLabel: '雷达', label: '深空雷达', swatchBg: '#05090d', swatchDot: '#06b6d4' },
] as const

const STORAGE_KEY = 'wait-site:theme'

function readInitialTheme(): SiteTheme {
  if (typeof window === 'undefined') return 'obsidian'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'obsidian' || saved === 'paper' || saved === 'radar') return saved
  } catch {
    // ignore storage failures
  }
  return 'obsidian'
}

type SiteThemeContextValue = {
  theme: SiteTheme
  setTheme: (next: SiteTheme) => void
}

const SiteThemeContext = createContext<SiteThemeContextValue>({
  theme: 'obsidian',
  setTheme: () => undefined,
})

export function SiteThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<SiteTheme>(readInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.wsTheme = theme
  }, [theme])

  const setTheme = useCallback((next: SiteTheme) => {
    setThemeState(next)
    document.documentElement.dataset.wsTheme = next
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore
    }
  }, [])

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme])
  return <SiteThemeContext.Provider value={value}>{children}</SiteThemeContext.Provider>
}

export function useSiteTheme() {
  return useContext(SiteThemeContext)
}

export function SiteThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useSiteTheme()

  return (
    <div
      role="group"
      aria-label="切换主题"
      className="inline-flex items-center rounded-lg border border-line bg-subtle p-0.5"
    >
      {SITE_THEMES.map((item) => {
        const active = theme === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setTheme(item.id)}
            aria-pressed={active}
            title={item.label}
            className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition-all ${
              active
                ? 'bg-card text-fg shadow-xs ring-1 ring-line'
                : 'text-muted hover:text-fg'
            }`}
          >
            <span
              className="relative inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-full border border-black/20"
              style={{ backgroundColor: item.swatchBg }}
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.swatchDot }} />
            </span>
            {!compact ? <span className="hidden sm:inline">{item.shortLabel}</span> : null}
          </button>
        )
      })}
    </div>
  )
}
