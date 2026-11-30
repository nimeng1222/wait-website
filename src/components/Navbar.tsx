import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { GithubIcon } from './GithubIcon'
import { SiteThemeSwitcher } from '@/theme'

const links = [
  { to: '/', label: '首页' },
  { to: '/docs', label: '使用文档' },
  { to: '/faq', label: '常见问题' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || open
          ? 'border-b border-line bg-bg/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo size={30} />
          <div className="leading-tight">
            <span className="block text-[15px] font-semibold tracking-tight text-fg">wait-monitor</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:block">
              Server Telemetry
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-1.5 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-subtle text-fg' : 'text-muted hover:bg-subtle/60 hover:text-fg'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

          <div className="mx-1 h-4 w-px bg-line" aria-hidden="true" />

          <SiteThemeSwitcher />

          <a
            href="https://github.com/nimeng1222/wait-release"
            target="_blank"
            rel="noreferrer"
            className="ml-1 inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-card px-3 text-xs font-medium text-fg transition-colors hover:border-accent/50 hover:bg-subtle"
          >
            <GithubIcon size={14} />
            GitHub
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <SiteThemeSwitcher compact />
          <button
            type="button"
            aria-label={open ? '关闭菜单' : '打开菜单'}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-card text-fg"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg/95 px-4 py-3 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'bg-subtle text-fg' : 'text-muted hover:text-fg'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href="https://github.com/nimeng1222/wait-release"
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center gap-2 rounded-lg border border-line bg-card px-3 py-2 text-sm font-medium text-fg"
            >
              <GithubIcon size={15} />
              GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
