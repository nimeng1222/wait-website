import { CodeBlock } from '@/components/CodeBlock'
import { Code, DocH1, DocH2, DocLead, DocNote, DocOl, DocP, DocTable, DocUl } from '@/components/doc'

// review-2026-11-30 P2-23: use --token-stdin consistent with the ps exposure warning and AdminClientsPage
const AGENT_CMD =
  'curl -fsSL https://raw.githubusercontent.com/nimeng1222/wait-release/v0.1.72/install-agent.sh -o install-agent.sh && read -r -s WAIT_AGENT_TOKEN && printf \'%s\\n\' "$WAIT_AGENT_TOKEN" | sudo bash install-agent.sh --endpoint "https://<主控地址>" --token-stdin; unset WAIT_AGENT_TOKEN'

const ENV_FILE_CMDS = `sudoedit /opt/wait/wait-agent.env   # 编辑 AGENT_TOKEN 与 AGENT_ENDPOINT
sudo chmod 600 /opt/wait/wait-agent.env
sudo systemctl restart wait-agent`

export function AgentGuide() {
  return (
    <div>
      <DocH1>安装 Agent</DocH1>
      <DocLead>
        Agent（wait-agent）负责采集被控机的 CPU、内存、磁盘、流量等数据并上报给服务端，支持
        Linux / Windows / macOS，资源占用极低。
      </DocLead>

      <DocH2>三步接入一台服务器</DocH2>
      <DocOl>
        <li>
          <strong className="text-slate-100">面板创建节点并生成一次性 token：</strong>
          登录 wait-monitor 管理后台，在「服务器」页面点击「添加节点」创建记录，随后在对应节点行点击「安装脚本」并在确认弹窗中生成一次性明文 token 与安装命令（明文 token 仅在本次弹窗展示一次；再次点击会重置旧 token）。
        </li>
        <li>
          <strong className="text-slate-100">被控机运行安装命令：</strong>
          执行以下命令后，粘贴上一步获得的一次性 token 并回车（输入不回显）：
        </li>
      </DocOl>
      <CodeBlock code={AGENT_CMD} title="install-agent.sh（推荐 --token-stdin）" />
      <DocUl>
        <li>
          <Code>--endpoint</Code>：主控地址，包含端口（默认 25774）或反代域名
        </li>
        <li>
          <Code>--token-stdin</Code>：从标准输入读取一次性 token，避免 token 出现在{' '}
          <Code>ps</Code> 进程参数与 shell 历史中
        </li>
      </DocUl>
      <DocOl>
        <li>
          <strong className="text-slate-100">验证上线：</strong>
          回到面板节点列表，节点状态变为「在线」即接入成功，数据秒级刷新。
        </li>
      </DocOl>
      <DocNote>
        Agent 内置指数退避重连机制：网络波动或服务端重启后会自动恢复连接，无需人工干预。
      </DocNote>

      <DocH2>生产环境说明：systemd 环境文件</DocH2>
      <DocP>
        不建议把 token 直接暴露在进程命令行中（<Code>ps</Code> 可见）。
        <Code>install-agent.sh</Code> 会自动将配置写入权限为 <Code>0600</Code> 的 systemd
        环境文件 <Code>/opt/wait/wait-agent.env</Code>（仅 root 可读），后续轮换 token 或调整地址可直接编辑该文件并重启服务：
      </DocP>
      <CodeBlock code={ENV_FILE_CMDS} title="/opt/wait/wait-agent.env" />
      <DocP>
        文件内容示例：
      </DocP>
      <CodeBlock
        code={'AGENT_ENDPOINT=https://<主控地址>\nAGENT_TOKEN=<节点token>'}
        title="wait-agent.env"
      />

      <DocH2>Windows 安装</DocH2>
      <DocP>
        从{' '}
        <a
          href="https://github.com/nimeng1222/wait-release/releases"
          target="_blank"
          rel="noreferrer"
          className="text-blue-400 hover:text-blue-300"
        >
          wait-agent Releases
        </a>{' '}
        下载 Windows 版本，解压后推荐通过环境变量 <Code>AGENT_ENDPOINT</Code> 与{' '}
        <Code>AGENT_TOKEN</Code>（或命令行参数 <Code>--endpoint</Code> / <Code>--token</Code>）启动{' '}
        <Code>wait-agent</Code> 二进制。
      </DocP>

      {/* review-2026-11-30 P2-23: clearly distinguish install-agent.sh flags from wait-agent binary flags */}
      <DocH2>install-agent.sh 安装脚本参数</DocH2>
      <DocTable
        head={['参数', '说明']}
        rows={[
          [<Code key="s1">--endpoint &lt;URL&gt;</Code>, '主控地址，如 https://<主控地址>'],
          [<Code key="s2">--token-stdin</Code>, '从标准输入读取节点 token（推荐，不暴露于进程命令行）'],
          [<Code key="s3">--token &lt;TOKEN&gt;</Code>, '通过命令行直接传入节点 token（不推荐，ps 可见；与 --token-stdin 互斥）'],
          [<Code key="s4">--install-dir &lt;DIR&gt;</Code>, '自定义安装目录（默认 /opt/wait）'],
          [<Code key="s5">--install-service-name &lt;NAME&gt;</Code>, '自定义 systemd 服务名（默认 wait-agent）'],
          [<Code key="s6">--uninstall</Code>, '本地无痕卸载 Agent（移除 systemd 服务、安装目录与环境文件）'],
        ]}
      />

      <DocH2>wait-agent 二进制运行参数</DocH2>
      <DocP>
        以下参数用于直接运行 <Code>wait-agent</Code> 二进制或在 systemd 服务中调整采样与重连行为（不由{' '}
        <Code>install-agent.sh</Code> 接收）：
      </DocP>
      <DocTable
        head={['参数', '说明']}
        rows={[
          [<Code key="1">--endpoint</Code>, '主控地址（也可通过环境变量 AGENT_ENDPOINT 配置）'],
          [<Code key="2">--token</Code>, '节点 token（优先使用环境变量 AGENT_TOKEN 或配置文件）'],
          [<Code key="3">--interval</Code>, '数据采集间隔（秒，默认 1.0）'],
          [<Code key="4">--reconnect-interval</Code>, '断线重连间隔基数（秒，默认 5），配合指数退避自动重连'],
          [<Code key="5">--ws-max-retries</Code>, 'WebSocket 最大重连次数（默认 -1，不限次数）'],
          [<Code key="6">--info-report-interval</Code>, '基础硬件信息上报间隔（分钟，默认 5）'],
        ]}
      />
    </div>
  )
}
