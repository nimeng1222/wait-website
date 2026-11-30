import { CodeBlock } from '@/components/CodeBlock'
import { Code, DocH1, DocH2, DocLead, DocNote, DocOl, DocP, DocTable } from '@/components/doc'

export function ConfigRef() {
  return (
    <div>
      <DocH1>配置参考</DocH1>
      {/* review-2026-11-30 P2-23: align deployment notes with script & binary methods (no official Docker image) */}
      <DocLead>
        wait-monitor 通过环境变量进行配置。脚本安装可通过{' '}
        <Code>sudo systemctl edit wait-monitor</Code> 添加 systemd drop-in 覆盖配置，直接运行二进制时可在启动命令前传入环境变量。
      </DocLead>

      <DocH2>环境变量</DocH2>
      <DocTable
        head={['变量', '默认值', '说明']}
        rows={[
          [
            <Code key="1">WAIT_LISTEN</Code>,
            <Code key="1d">0.0.0.0:25774</Code>,
            'HTTP 服务监听地址，修改端口在此配置',
          ],
          [
            <Code key="2">WAIT_CORS_ALLOWLIST</Code>,
            '空（拒绝所有跨域）',
            '跨域来源白名单，逗号分隔；未设置时拒绝一切跨域请求',
          ],
          [
            <Code key="3">WAIT_WS_DISABLE_ORIGIN</Code>,
            <Code key="3d">false</Code>,
            '设为 true 禁用 WebSocket Origin 校验（仅限调试，生产环境不要开启）',
          ],
          [
            <Code key="4">WAIT_ENABLE_CLOUDFLARED</Code>,
            <Code key="4d">false</Code>,
            '设为 true 启用内嵌 Cloudflare Tunnel，无公网 IP 时访问面板',
          ],
          [
            <Code key="5">WAIT_CLOUDFLARED_TOKEN</Code>,
            '空',
            'Cloudflare Tunnel 的 token，WAIT_ENABLE_CLOUDFLARED=true 时必填',
          ],
          [
            <Code key="6">WAIT_MAIN_RELEASE_VERSION</Code>,
            '最新版',
            '安装脚本使用：固定安装 / 升级到指定版本（如 vX.Y.Z）',
          ],
          [
            <Code key="7">GOMEMLIMIT</Code>,
            '未设置',
            '可选 Go 运行时软内存上限（例如 400MiB，按主机内存按需设置）',
          ],
          [
            <Code key="8">GOGC</Code>,
            <Code key="8d">100</Code>,
            '可选 Go GC 目标百分比（Go 默认值 100，按需调优）',
          ],
        ]}
      />

      <DocH2>端口与目录速查</DocH2>
      <DocTable
        head={['项目', '值']}
        rows={[
          ['默认端口', <Code key="1">25774</Code>],
          ['安装目录', <Code key="2">/opt/wait-monitor</Code>],
          ['数据目录', <Code key="3">/opt/wait-monitor/data</Code>],
          [
            '初始凭据文件（脚本安装）',
            <Code key="4">/opt/wait-monitor/data/initial-admin-credentials.json</Code>,
          ],
          [
            '初始凭据文件（二进制直启）',
            <Code key="4b">./data/initial-admin-credentials.json</Code>,
          ],
          ['Agent 环境文件', <Code key="5">/opt/wait/wait-agent.env</Code>],
        ]}
      />

      <DocH2>通过 Cloudflare Tunnel 访问（无公网 IP）</DocH2>
      <DocP>服务器没有公网 IP 时，可以使用内嵌的 cloudflared，无需单独安装：</DocP>
      <DocOl>
        <li>在 Cloudflare Zero Trust 控制台创建 Tunnel，复制 token；</li>
        <li>
          {/* review-2026-11-30 P2-23: backend checks strings.ToLower(...) == "true", NOT "1" */}
          配置环境变量 <Code>WAIT_ENABLE_CLOUDFLARED=true</Code> 与{' '}
          <Code>WAIT_CLOUDFLARED_TOKEN=&lt;你的token&gt;</Code>；
        </li>
        <li>重启服务，通过 Cloudflare 分配的域名访问面板。</li>
      </DocOl>
      <CodeBlock
        code={'WAIT_ENABLE_CLOUDFLARED=true\nWAIT_CLOUDFLARED_TOKEN=<你的token>'}
        title="环境变量示例"
      />

      <DocH2>跨域（CORS）说明</DocH2>
      <DocP>
        默认未设置 <Code>WAIT_CORS_ALLOWLIST</Code> 时，服务端拒绝所有跨域请求——这是安全默认值，
        不是故障。需要跨域访问（例如独立部署前端）时，将允许的来源逐条写入，逗号分隔：
      </DocP>
      <CodeBlock
        code={'WAIT_CORS_ALLOWLIST="https://console.example.com,https://admin.example.com"'}
        title="环境变量示例"
      />
      <DocNote>
        WebSocket 默认校验 Origin。仅在调试时可设置 <Code>WAIT_WS_DISABLE_ORIGIN=true</Code>{' '}
        禁用该校验，问题解决后应立即移除。
      </DocNote>
    </div>
  )
}
