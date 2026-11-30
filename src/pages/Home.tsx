import { useState } from 'react'
import { Link } from 'react-router'
import {
  Activity,
  ArrowRight,
  BellRing,
  Database,
  Feather,
  Package,
  Palette,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Wallet,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { BrowserFrame } from '@/components/BrowserFrame'
import { CodeBlock } from '@/components/CodeBlock'
import { GithubIcon } from '@/components/GithubIcon'
import { LiveDashboardPreview } from '@/components/LiveDashboardPreview'
import { SITE_THEMES, useSiteTheme, type SiteTheme } from '@/theme'

const INSTALL_CMD =
  'curl -fsSL https://raw.githubusercontent.com/nimeng1222/wait-release/v0.1.72/install-wait.sh -o install-wait.sh && sudo bash install-wait.sh'
// review-2026-11-30 P2-23: pass token via stdin (--token-stdin) instead of ps-visible CLI argv
const AGENT_CMD =
  'curl -fsSL https://raw.githubusercontent.com/nimeng1222/wait-release/v0.1.72/install-agent.sh -o install-agent.sh && read -r -s WAIT_AGENT_TOKEN && printf \'%s\\n\' "$WAIT_AGENT_TOKEN" | sudo bash install-agent.sh --endpoint "https://<主控地址>" --token-stdin; unset WAIT_AGENT_TOKEN'

const features: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Activity,
    title: '秒级实时遥测',
    desc: '服务端主动推送，秒级刷新 CPU、内存、磁盘、网速与温度，卡片与高密度表格双视图自由切换。',
  },
  {
    icon: ShieldAlert,
    title: '合成监控与事件中心',
    desc: '支持 HTTP / TCP / DNS / TLS 与 OpenAI 模型探测、维护窗口和故障事件时间线，状态一目了然。',
  },
  {
    icon: BellRing,
    title: '多渠道告警路由',
    desc: '覆盖离线、负载、流量、到期与合成探测告警，支持按来源配置渠道链、失败回退与超时升级。',
  },
  {
    icon: Wallet,
    title: '账单与续费追踪',
    desc: '记录多币种价格与周期，自动核算剩余价值与到期倒计时，续费提醒不再靠记忆。',
  },
  {
    icon: Radar,
    title: 'Ping 拨测与链路质量',
    desc: 'ICMP / TCP / HTTP 三种拨测方式，丢包率与多链路延迟对比图表直观呈现网络状态。',
  },
  {
    icon: ShieldCheck,
    title: '签名验真与安全优先',
    desc: '二进制安装包 SHA-256 校验与 ECDSA 固定公钥验签，Token 通过 stdin 注入，拒绝明文落参。',
  },
]

const highlights: { icon: LucideIcon; text: string }[] = [
  { icon: Package, text: 'Go 单二进制' },
  { icon: Database, text: 'SQLite 零依赖' },
  { icon: Palette, text: '三套精选主题' },
  { icon: ShieldCheck, text: 'ECDSA 签名安装' },
  { icon: Feather, text: 'Agent 低占用' },
  { icon: Zap, text: '秒级推送' },
]

export function Home() {
  const { theme: siteTheme } = useSiteTheme()
  const [showcaseTheme, setShowcaseTheme] = useState<SiteTheme | null>(null)
  const activePreviewTheme = showcaseTheme ?? siteTheme

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.18fr]">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 font-mono text-[11px] font-medium text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                开源 · 自托管 · 轻量精密
              </span>
              <h1 className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight text-fg sm:text-5xl">
                你的服务器，
                <span className="text-accent">一目了然</span>
              </h1>
              <p className="mt-5 max-w-lg text-[15px] leading-7 text-muted">
                wait-monitor 是轻量级自托管服务器监控系统：Go 单二进制服务端 + 低占用探针
                Agent，内置黑曜精密 / 极简纸墨 / 深空雷达三套视觉主题，实时监控、合成监控与事件中心、多渠道告警路由、账单管理，一个面板全部搞定。
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/docs"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg shadow-sm transition-opacity hover:opacity-90"
                >
                  快速开始
                  <ArrowRight size={15} />
                </Link>
                <a
                  href="https://github.com/nimeng1222/wait-release"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/50 hover:bg-subtle"
                >
                  <GithubIcon size={15} />
                  GitHub
                </a>
              </div>
              <div className="mt-8">
                <CodeBlock code={INSTALL_CMD} title="一行命令，完成服务端安装" />
              </div>
            </div>

            <div className="relative min-w-0">
              <BrowserFrame url="https://status.example.com">
                <LiveDashboardPreview theme={siteTheme} compact />
              </BrowserFrame>
            </div>
          </div>
        </div>
      </section>

      {/* 技术亮点条 */}
      <section className="border-y border-line bg-card/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-5 sm:px-6">
          {highlights.map((h) => (
            <div key={h.text} className="flex items-center gap-2 text-xs font-medium text-muted sm:text-sm">
              <h.icon size={15} className="text-accent" />
              {h.text}
            </div>
          ))}
        </div>
      </section>

      {/* 特性网格 */}
      <section className="overflow-hidden py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Capabilities
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-fg sm:text-3xl">
              一个面板，管好所有服务器
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-7 text-muted">
              从秒级遥测到故障事件再到成本账单，覆盖个人与小型团队管理多台服务器的日常需求。
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="ws-card group rounded-2xl border border-line bg-card p-5 transition-colors hover:border-accent/45"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  <f.icon size={18} />
                </div>
                <h3 className="mt-4 text-[15px] font-semibold tracking-tight text-fg">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 三步上手 */}
      <section className="border-y border-line bg-card/45 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Quickstart
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-fg sm:text-3xl">
              三步上手
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-7 text-muted">
              从安装到看到第一台服务器的实时数据，只需要几分钟。
            </p>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            <div className="ws-card min-w-0 rounded-2xl border border-line bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-semibold text-accent-fg">
                  01
                </span>
                <h3 className="text-[15px] font-semibold text-fg">安装服务端</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">
                单二进制 + 内嵌前端 + SQLite，零外部依赖。安装脚本自动完成部署并托管到 systemd。
              </p>
              <CodeBlock code={INSTALL_CMD} title="install-wait.sh" />
            </div>

            <div className="ws-card min-w-0 rounded-2xl border border-line bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-semibold text-accent-fg">
                  02
                </span>
                <h3 className="text-[15px] font-semibold text-fg">创建节点</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">
                访问{' '}
                <code className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-xs text-inline-code">
                  http://&lt;服务器IP&gt;:25774
                </code>{' '}
                登录面板（初始账号密码见数据目录凭据文件），新建节点后点击「安装脚本」确认生成一次性 token 与安装命令。
              </p>
              <div className="my-4 rounded-xl border border-dashed border-line bg-subtle/60 px-4 py-6 text-center text-xs leading-6 text-muted">
                管理后台 → 服务器 → 添加节点 → 点击「安装脚本」生成一次性 token
              </div>
            </div>

            <div className="ws-card min-w-0 rounded-2xl border border-line bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent font-mono text-xs font-semibold text-accent-fg">
                  03
                </span>
                <h3 className="text-[15px] font-semibold text-fg">安装 Agent</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">
                在被控机上运行安装脚本并按提示粘贴一次性 token（通过 stdin 传入，避免在进程命令行泄露），数秒内即可上线。
              </p>
              <CodeBlock code={AGENT_CMD} title="install-agent.sh" />
            </div>
          </div>
        </div>
      </section>

      {/* 交互式三主题仪表盘展示 */}
      <section className="overflow-hidden py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Three Crafted Themes
            </span>
            <h2 className="mt-2 text-center text-2xl font-bold tracking-tight text-fg sm:text-3xl">
              精心打磨的三套视觉主题
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-[15px] leading-7 text-muted">
              内置黑曜精密、极简纸墨与深空雷达三套独立配色体系；支持访客一键切换、管理员设为站点默认，卡片与高密度表格双视图兼得。
            </p>
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-line bg-subtle p-1">
              {SITE_THEMES.map((item) => {
                const active = activePreviewTheme === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setShowcaseTheme(item.id)}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all ${
                      active ? 'bg-card text-fg shadow-xs ring-1 ring-line' : 'text-muted hover:text-fg'
                    }`}
                  >
                    <span
                      className="inline-flex h-3 w-3 items-center justify-center rounded-full border border-black/20"
                      style={{ backgroundColor: item.swatchBg }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.swatchDot }} />
                    </span>
                    {item.label}
                  </button>
                )
              })}
            </div>
            <div className="relative mt-8 w-full max-w-5xl">
              <BrowserFrame url="https://status.your-server.example">
                <LiveDashboardPreview theme={activePreviewTheme} interactiveView />
              </BrowserFrame>
            </div>
          </div>
        </div>
      </section>

      {/* CTA 收尾 */}
      <section className="border-t border-line bg-card/55 py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            现在开始监控你的服务器
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-7 text-muted">
            开源免费，数据完全掌握在自己手里。
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/docs"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg shadow-sm transition-opacity hover:opacity-90"
            >
              阅读使用文档
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/50 hover:bg-subtle"
            >
              常见问题
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
