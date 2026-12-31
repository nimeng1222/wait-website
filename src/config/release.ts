// review-2026-12-10: single source of truth for wait-release installer commands.
// Bump RELEASE_VERSION in one place when cutting a new release.
export const RELEASE_REPO = 'nimeng1222/wait-release'
export const RELEASE_VERSION = 'v0.1.85'

const RELEASE_RAW_BASE = `https://raw.githubusercontent.com/${RELEASE_REPO}/${RELEASE_VERSION}`

// Root/sudo compatibility: root (even without sudo installed) runs directly;
// a non-root shell uses sudo only when it exists; otherwise fail with a hint.
const ROOT_OR_SUDO_GUARD =
  `if [ "$(id -u)" -ne 0 ] && ! command -v sudo >/dev/null 2>&1; then ` +
  `printf '错误：当前用户不是 root 且未找到 sudo，请切换到 root（例如 su -）后重试\\n' >&2; exit 1; fi && ` +
  `as_root() { if [ "$(id -u)" -eq 0 ]; then "$@"; else sudo "$@"; fi; }`

// 一次性 Token 提示：明确告知粘贴内容不显示、回车继续，空输入直接报错。
const AGENT_TOKEN_PROMPT =
  `printf '请粘贴一次性 Agent Token（输入时不显示），粘贴后按回车继续: ' >&2 && ` +
  `IFS= read -r -s WAIT_AGENT_TOKEN && printf '\\n' >&2 && ` +
  `if [ -z "$WAIT_AGENT_TOKEN" ]; then printf '错误：未输入 Token，已取消\\n' >&2; exit 1; fi`

export const SERVER_INSTALL_CMD = `(d=$(mktemp -d) && trap 'rm -rf "$d"' EXIT && curl -fsSL '${RELEASE_RAW_BASE}/install-wait.sh' -o "$d/install-wait.sh" && chmod 700 "$d/install-wait.sh" && ${ROOT_OR_SUDO_GUARD} && as_root bash "$d/install-wait.sh")`

// review-2026-11-30 P2-23 / review-2026-12-10: download into a private mktemp -d dir with EXIT cleanup
// and pass the agent token via stdin (--token-stdin) instead of ps-visible CLI argv.
export const AGENT_INSTALL_CMD = `(d=$(mktemp -d) && trap 'rm -rf "$d"' EXIT && curl -fsSL '${RELEASE_RAW_BASE}/install-agent.sh' -o "$d/install-agent.sh" && chmod 700 "$d/install-agent.sh" && ${ROOT_OR_SUDO_GUARD} && ${AGENT_TOKEN_PROMPT} && printf '%s\\n' "$WAIT_AGENT_TOKEN" | as_root bash "$d/install-agent.sh" --endpoint "https://<主控地址>" --token-stdin; _rc=$?; unset WAIT_AGENT_TOKEN; exit "$_rc")`
