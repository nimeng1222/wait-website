// review-2026-12-10: single source of truth for wait-release installer commands.
// Bump RELEASE_VERSION in one place when cutting a new release.
export const RELEASE_REPO = 'nimeng1222/wait-release'
export const RELEASE_VERSION = 'v0.1.80'

const RELEASE_RAW_BASE = `https://raw.githubusercontent.com/${RELEASE_REPO}/${RELEASE_VERSION}`

export const SERVER_INSTALL_CMD = `(d=$(mktemp -d) && trap 'rm -rf "$d"' EXIT && curl -fsSL '${RELEASE_RAW_BASE}/install-wait.sh' -o "$d/install-wait.sh" && chmod 700 "$d/install-wait.sh" && sudo bash "$d/install-wait.sh")`

// review-2026-11-30 P2-23 / review-2026-12-10: download into a private mktemp -d dir with EXIT cleanup
// and pass the agent token via stdin (--token-stdin) instead of ps-visible CLI argv.
export const AGENT_INSTALL_CMD = `(d=$(mktemp -d) && trap 'rm -rf "$d"' EXIT && curl -fsSL '${RELEASE_RAW_BASE}/install-agent.sh' -o "$d/install-agent.sh" && chmod 700 "$d/install-agent.sh" && read -r -s WAIT_AGENT_TOKEN && printf '%s\\n' "$WAIT_AGENT_TOKEN" | sudo bash "$d/install-agent.sh" --endpoint "https://<主控地址>" --token-stdin; unset WAIT_AGENT_TOKEN)`
