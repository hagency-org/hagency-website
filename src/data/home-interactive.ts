import { b, type Text } from './site';

export type HeroAgentId = 'codex' | 'claude' | 'octos' | 'antigravity';

export interface HeroAgentPreset {
  id: HeroAgentId;
  name: string;
  tag: string;
  accent: 'teal' | 'blue' | 'amber' | 'iris';
  binary: string;
  protocol: string;
  minVersion: string;
  signInBadge: Text;
  roomName: string;
  roomMembers: string;
  prompt: Text;
  reply: Text;
  actionType: 'approval' | 'pool' | 'profile' | 'acp';
  cardTitle: Text;
  cardCmd: string;
  cardMeta: Text;
  approveLabel: Text;
  approvedLabel: Text;
  approvedNote: Text;
  boundary: Text;
}

export const heroData = {
  version: 'v0.5.0-rc.22',
  pillBadge: 'v0.5.0-rc.22',
  pillMeta: b('Matrix E2EE · Native Rust · 4 Local CLIs', 'Matrix 端到端加密 · 原生 Rust · 4 大本地 CLI'),
  headlineStart: b('Coding agents inside your', '让编程智能体进入你的'),
  headlineAccent: b('encrypted team rooms.', '加密团队房间。'),
  lead: b(
    'Hagency pairs a native Rust/Makepad Matrix workspace with a self-hostable Rust server. It auto-discovers signed-in Codex, Claude Code, Octos, and Antigravity CLIs on your machine and lets teams share approved quota pools without ever copying API keys.',
    'Hagency 融合原生 Rust/Makepad 客户端与可自托管服务端，自动发现本机已登录的 Codex、Claude Code、Octos 与 Antigravity (agy)，在端到端加密房间与审批资源池中协作，凭据始终不离本机。'
  ),
  ctaPrimary: b('Download v0.5.0-rc.22', '下载 v0.5.0-rc.22'),
  ctaSecondary: b('Interactive Sandbox', '信任边界演练'),
  ctaGithub: b('GitHub', 'GitHub 源码'),
  quickCopies: [
    {
      id: 'dmg',
      label: b('macOS ARM64', 'macOS 安装包'),
      display: 'curl -fsSLO .../v0.5.0-rc.22/hagency-desktop-macos-arm64.dmg',
      cmd: 'curl -fsSLO https://github.com/hagency-org/hagency-desktop/releases/download/v0.5.0-rc.22/hagency-desktop-macos-arm64.dmg'
    },
    {
      id: 'server',
      label: b('Self-Host Server', '自建服务端'),
      display: 'git clone https://github.com/hagency-org/hagency-server.git',
      cmd: 'git clone https://github.com/hagency-org/hagency-server.git && cd hagency-server && just init-docker'
    }
  ],
  workspaceTitle: b('Hagency Desktop · Encrypted Team Workspace', 'Hagency Desktop · 加密团队工作台'),
  firewallLabel: b('LOCAL CUSTODY BOUNDARY · 0 KEYS LEAVE MACHINE', '本机托管防线 · 零密钥离开电脑'),
  metrics: [
    {
      value: b('4 Local CLIs', '4 大本地 CLI'),
      accent: 'teal' as const,
      label: b('Codex, Claude Code, Octos & Antigravity auto-discovered', 'Codex、Claude Code、Octos 与 Antigravity 自动发现')
    },
    {
      value: b('0 Keys Copied', '0 密钥外泄'),
      accent: 'blue' as const,
      label: b('Signed-in CLI credentials stay inside your local OS vault', '已登录 CLI 凭据留在本地系统保险库，零拷贝外泄')
    },
    {
      value: b('1 Rust Server', '1 个 Rust 进程'),
      accent: 'amber' as const,
      label: b('Embedded Palpo Matrix, Pasion OAuth & policy control plane', '单进程集成 Palpo Matrix、Pasion 认证与策略控制面')
    },
    {
      value: b('E2EE Native', '原生 GPU + E2EE'),
      accent: 'iris' as const,
      label: b('Makepad GPU Desktop for macOS ARM64 & Windows x86-64', 'Makepad 原生 GPU 桌面端，支持 macOS ARM64 与 Windows')
    }
  ],
  agents: [
    {
      id: 'codex',
      name: 'Codex',
      tag: 'App Server',
      accent: 'teal',
      binary: '~/.local/bin/codex',
      protocol: 'JSON-RPC / stdio',
      minVersion: '>= 0.167.0',
      signInBadge: b('Reusing ~/.codex sign-in', '复用 ~/.codex 登录态'),
      roomName: '#api-refactor',
      roomMembers: '4 · E2EE',
      prompt: b(
        '@codex-dev audit the token-renewal path and prepare a minimal patch with tests.',
        '@codex-dev 检查令牌续期路径，准备最小补丁并补齐单元测试。'
      ),
      reply: b(
        'Scanned 14 files in the shared project folder. Patch staged in isolated workspace; waiting for owner approval to run tests.',
        '已扫描共享项目目录中的 14 个文件。补丁已在隔离工作区就绪，等待所有者批准运行测试。'
      ),
      actionType: 'approval',
      cardTitle: b('Tool Approval · Shell Execution', '工具审批 · Shell 执行'),
      cardCmd: 'cargo test --lib token_renewal',
      cardMeta: b('Bound to @alex · 2 min window · Receipt #418', '绑定决策人 @alex · 2 分钟窗口 · 回执 #418'),
      approveLabel: b('Approve Once', '单次批准'),
      approvedLabel: b('Approved · Tests 42/42', '已批准 · 测试 42/42 通过'),
      approvedNote: b('Signed decision delivered to local owner daemon; command finished with exit 0.', '绑定决策已送达本机守护进程，命令以退出码 0 完成。'),
      boundary: b('Isolated workspace · API keys stripped · owner-confirmed', '独立工作区 · 剔除 API Key · 所有者确认')
    },
    {
      id: 'claude',
      name: 'Claude Code',
      tag: 'Containers',
      accent: 'amber',
      binary: '/opt/homebrew/bin/claude',
      protocol: 'Native CLI / MCP',
      minVersion: '>= 2.1.322',
      signInBadge: b('Reusing ~/.claude sign-in', '复用 ~/.claude 登录态'),
      roomName: '#release-ops',
      roomMembers: '6 · E2EE',
      prompt: b(
        '@claude-pool verify the schema migration trigger and summarize rollback boundaries.',
        '@claude-pool 校验数据库迁移触发器，并整理前向迁移边界说明。'
      ),
      reply: b(
        'Running inside confined container with room MCP tools attached. Verified forward-only constraints across 3 migration files.',
        '正在受限容器内运行并挂载房间 MCP 工具，已校验 3 个迁移文件的前向唯一约束。'
      ),
      actionType: 'pool',
      cardTitle: b('Shared Pool Lease · Active', '共享资源池租约 · 运行中'),
      cardCmd: 'claude --container --no-host-hooks',
      cardMeta: b('Owner: @alex · 12.4k / 250k weekly ceiling', '所有者 @alex · 本周额度 12.4k / 250k'),
      approveLabel: b('Inspect Lease', '查验租约'),
      approvedLabel: b('Lease Verified · Sealed', '租约校验通过 · 已密封'),
      approvedNote: b('Postpaid receipt recorded on owner ledger; owner hooks & personal settings excluded.', '后付费回执已记入所有者账本，宿主钩子与私密配置完全隔离。'),
      boundary: b('OCI container or macOS Seatbelt · session sealed at stop', '容器或 macOS Seatbelt 隔离 · 停止后密封会话')
    },
    {
      id: 'octos',
      name: 'Octos',
      tag: 'OUP / Local',
      accent: 'blue',
      binary: '~/.cargo/bin/octos',
      protocol: 'OUP / stdio',
      minVersion: 'Host-scoped OUP',
      signInBadge: b('Local profiles from ~/.octos', '自动列出 ~/.octos 配置'),
      roomName: '#onprem-ml',
      roomMembers: '3 · E2EE',
      prompt: b(
        '@octos-local review our internal CUDA kernel using the air-gapped endpoint profile.',
        '@octos-local 使用内网模型端点配置审阅内部 CUDA 核函数实现。'
      ),
      reply: b(
        'Selected local profile lab-vllm-70b. Reviewed 3 kernel files with zero external network calls and posted inline notes.',
        '已选用本地配置档 lab-vllm-70b，零外网调用完成 3 个核函数文件审阅并输出行内建议。'
      ),
      actionType: 'profile',
      cardTitle: b('Local Profile · lab-vllm-70b', '本地配置档 · lab-vllm-70b'),
      cardCmd: 'octos --profile lab-vllm-70b --oup',
      cardMeta: b('Custom LAN endpoint · Independent per-profile accounting', '自建局域网端点 · 同模型多配置独立记账'),
      approveLabel: b('Verify Profile', '校验配置'),
      approvedLabel: b('Profile Isolated · 0 External Calls', '配置已隔离 · 0 外部请求'),
      approvedNote: b('Each Octos profile retains its own model endpoint and credentials on disk.', '每个 Octos 配置档在磁盘上独立保管自己的端点与凭据。'),
      boundary: b('Host-scoped OUP isolation · local or custom inference', '宿主级 OUP 隔离 · 支持本地与自建推理端点')
    },
    {
      id: 'antigravity',
      name: 'Antigravity',
      tag: 'ACP v1',
      accent: 'iris',
      binary: '~/.local/bin/agy',
      protocol: 'ACP v1 / poll-v6',
      minVersion: '>= 1.5.16',
      signInBadge: b('Reusing agy Keychain / ADC', '复用 agy 钥匙串 / ADC'),
      roomName: '#design-sys',
      roomMembers: '5 · E2EE',
      prompt: b(
        '@agy-gemini compare live model effort tiers and refactor the layout tokens.',
        '@agy-gemini 对比实时模型推理档位，并重构布局设计令牌。'
      ),
      reply: b(
        'Connected over ACP v1 stdio with sandbox enabled and telemetry disabled. Updated 6 token sheets and attached preview files.',
        '已通过 ACP v1 stdio 在沙箱模式连接（关闭遥测），更新 6 份令牌样式并附带预览产物。'
      ),
      actionType: 'acp',
      cardTitle: b('Antigravity ACP v1 · poll-v6', 'Antigravity ACP v1 · poll-v6'),
      cardCmd: 'agy acp --stdio --sandbox --disable-telemetry',
      cardMeta: b('Live Gemini & Claude catalog · MCP room tools bridged', '实时 Gemini 与 Claude 目录 · 已桥接房间 MCP 工具'),
      approveLabel: b('Inspect ACP', '查验 ACP'),
      approvedLabel: b('ACP Sandbox Active · 0 Telemetry', 'ACP 沙箱生效 · 零遥测'),
      approvedNote: b('Credentials remain inside agy keychain/ADC; shared pools negotiate poll-v6.', '凭据完全保留在 agy 钥匙串或 ADC，共享池通过 poll-v6 协商。'),
      boundary: b('ACP native --sandbox · credentials stay in agy vault', 'ACP 原生沙箱 · 凭据保留在 agy 保险库')
    }
  ] as HeroAgentPreset[]
};

export interface OsDiscoveryPreset {
  id: 'macos' | 'linux' | 'windows';
  label: string;
  daemonLabel: Text;
  paths: string[];
  detected: { name: string; resolved: string; configDir: string }[];
}

export const bentoData = {
  eyebrow: b('01 / ENGINEERED FOR REAL WORKSTATIONS', '01 / 为真实开发者本机环境而生'),
  title: b('Four engineering pillars. Zero glue scripts.', '四大工程支柱，告别胶水脚本。'),
  lead: b(
    'Every control in Hagency maps to real Rust code in Desktop and Server—from Finder-safe CLI discovery to owner-confirmed resource pools.',
    'Hagency 的每一项控制都直接对应 Desktop 与 Server 的真实 Rust 实现——从脱离终端 PATH 的 CLI 自动发现，到所有者审批的共享资源池。'
  ),
  cta: b('Explore all 34 capabilities', '浏览全部 34 项能力'),
  discovery: {
    chip: b('Auto-Discovery · 3-State Custody', '自动发现 · 三态托管'),
    title: b('Instant CLI discovery & sign-in reuse', '零配置发现本机 CLI，直接复用登录态'),
    body: b(
      'Even when launched from Finder, Dock, Windows Start Menu, or a launchd/systemd background daemon, Hagency locates your installed CLIs, reuses existing sign-ins, and honors per-profile Disconnect.',
      '即便从访达、程序坞、Windows 开始菜单或 launchd/systemd 后台服务启动，Hagency 也能准确找到已安装的四大 CLI 并直接复用登录态，同时严格尊重每个账户的显式断开标记。'
    ),
    states: [
      {
        id: 'auto',
        label: b('Auto (Default)', 'Auto（默认自动）'),
        marker: b('no marker file', '无标记文件'),
        detail: b(
          'Discovers installed CLI binaries and local config folders automatically across both Local Agents and Coding Agents.',
          '无标记文件时自动发现已安装的 CLI 与本地配置目录，同时在本地 Agent 与资源池中可用。'
        )
      },
      {
        id: 'connected',
        label: b('Connected', 'Connected（已绑定）'),
        marker: b('"home": "<canonical>"', '"home": "<canonical>"'),
        detail: b(
          'Pinned to your exact canonical config folder; survives restarts and upgrades without copying any secret.',
          '锁定到规范化本地配置目录；重启与升级后持续生效，不复制任何密钥。'
        )
      },
      {
        id: 'disconnected',
        label: b('Disconnected', 'Disconnected（已断开）'),
        marker: b('"disconnected": true', '"disconnected": true'),
        detail: b(
          'Persists a per-profile disconnect marker so this owner account stays isolated until you explicitly reconnect.',
          '仅对当前所有者配置写入断开标记，重启也不会私自重新连接，直到你手动恢复。'
        )
      }
    ],
    oses: [
      {
        id: 'macos',
        label: 'macOS',
        daemonLabel: b('launchd + Finder PATH enrichment', 'launchd 与访达精简 PATH 补全'),
        paths: ['~/.local/bin', '/opt/homebrew/bin', '~/.cargo/bin', '~/.nvm / ~/.volta', 'Antigravity.app', 'ChatGPT.app'],
        detected: [
          { name: 'Codex', resolved: '~/.local/bin/codex', configDir: '~/.codex' },
          { name: 'Claude Code', resolved: '/opt/homebrew/bin/claude', configDir: '~/.claude' },
          { name: 'Octos', resolved: '~/.cargo/bin/octos', configDir: '~/.octos' },
          { name: 'Antigravity', resolved: '~/.local/bin/agy', configDir: '~/.gemini/antigravity-cli' }
        ]
      },
      {
        id: 'linux',
        label: 'Linux',
        daemonLabel: b('systemd user service PATH', 'systemd 用户服务 PATH 补全'),
        paths: ['~/.local/bin', '~/.cargo/bin', '~/.npm-global/bin', 'mise / asdf shims', '~/.local/share/pnpm', '/usr/local/bin'],
        detected: [
          { name: 'Codex', resolved: '~/.npm-global/bin/codex', configDir: '~/.codex' },
          { name: 'Claude Code', resolved: '~/.local/bin/claude', configDir: '~/.claude' },
          { name: 'Octos', resolved: '~/.cargo/bin/octos', configDir: '~/.octos' },
          { name: 'Antigravity', resolved: '~/.local/bin/agy', configDir: '~/.gemini/antigravity-cli' }
        ]
      },
      {
        id: 'windows',
        label: 'Windows',
        daemonLabel: b('USERPROFILE + WinGet .exe scan', 'USERPROFILE 与 WinGet .exe 扫描'),
        paths: ['%USERPROFILE%\\.local\\bin', '.cargo\\bin', 'WinGet\\Links', 'Programs\\*', '%APPDATA%\\npm'],
        detected: [
          { name: 'Codex', resolved: '%APPDATA%\\npm\\codex.exe', configDir: '%USERPROFILE%\\.codex' },
          { name: 'Claude Code', resolved: '%USERPROFILE%\\.local\\bin\\claude.exe', configDir: '%USERPROFILE%\\.claude' },
          { name: 'Octos', resolved: '%USERPROFILE%\\.cargo\\bin\\octos.exe', configDir: '%USERPROFILE%\\.octos' },
          { name: 'Antigravity', resolved: '%LOCALAPPDATA%\\Programs\\agy\\agy.exe', configDir: '%USERPROFILE%\\.gemini\\antigravity-cli' }
        ]
      }
    ] as OsDiscoveryPreset[]
  },
  pools: {
    chip: b('Resource Pools · Owner Custody', '共享资源池 · 所有者托管'),
    title: b('Share approved quota, never credentials', '共享经批准的额度，永不交出凭据'),
    body: b(
      'Inline verified user search adds teammates right below your cursor. Set recurring token ceilings, run pooled tasks in containers or sandboxes, and reconcile postpaid receipts on your ledger.',
      '光标下方内联搜索即可一键添加经验证协作者，设定周期 token 上限；池化任务在容器或沙箱中隔离运行，用量在你的本地账本后付费对账。'
    ),
    modes: [
      {
        id: 'approve',
        label: b('Approve Pool Grant', '批准池化额度'),
        badge: b('LEASE ISSUED · POLL-V6', '租约已签发 · POLL-V6'),
        user: '@maya:lab.example',
        ceiling: '250,000 tok / week',
        meterPct: 28,
        meterText: b('70,400 / 250,000 tok settled (28%)', '已结算 70,400 / 250,000 tok（28%）'),
        isolation: b('OCI Container / Seatbelt · No host hooks', 'OCI 容器 / Seatbelt 隔离 · 不继承宿主钩子'),
        note: b(
          'Teammates invoke work through your online daemon while keys stay local. Stopping the pool fences new work immediately.',
          '协作者通过你在线的守护进程发起任务，凭据始终不离本机；随时停用资源池即可立即阻断新请求。'
        )
      },
      {
        id: 'private',
        label: b('Keep Personal Only', '仅个人使用'),
        badge: b('OWNER PRIVATE CHAT', '仅所有者私聊'),
        user: '@alex:lab.example',
        ceiling: b('Owner-managed policy', '所有者自定策略'),
        meterPct: 12,
        meterText: b('Private workspace · 0 shared grants active', '独立私密工作区 · 0 条对外共享租约'),
        isolation: b('Private local workspace · Direct owner control', '独立本地工作区 · 所有者直接控制'),
        note: b(
          'Start with a personal Agent without creating any Space or Resource Pool. Bind a team room only when you choose to share.',
          '无需创建 Space 或资源池即可先用个人 Agent；只有当你主动绑定团队房间时，协作者才能参与。'
        )
      }
    ]
  },
  spaces: {
    chip: b('Matrix Spaces · Room Sovereignty', 'Matrix Space · 房间主权'),
    title: b('Shared project folders, independent room ACLs', '共享项目目录，房间权限依然独立'),
    body: b(
      'Projects map cleanly to Matrix Spaces with optional shared project folders and MCP room tools (up to 64 files / 64 MiB per exchange). Joining a Space never grants access to private child rooms.',
      'Project 直接映射为 Matrix Space，支持共享项目目录与房间 MCP 工具（单次最多交换 64 文件 / 64 MiB）。加入 Space 绝不会暗中放开私密子房间的访问权。'
    ),
    rooms: [
      {
        id: 'bound',
        name: '#core-runtime',
        badge: b('Agent Bound · E2EE', '已绑定 Agent · 端到端加密'),
        members: b('4 humans · 2 coding agents', '4 位成员 · 2 个编程 Agent'),
        folder: b('Shared Space folder mounted · MCP room tools active', '共享 Space 目录已挂载 · 房间 MCP 工具就绪'),
        policy: b('Explicit @mention required · Structured approval cards on', '需明确 @提及触发 · 已启用结构化审批卡片')
      },
      {
        id: 'private',
        name: '#security-triage',
        badge: b('Human Only · Isolated', '仅限人工 · 权限隔离'),
        members: b('2 humans · 0 agents', '2 位成员 · 0 个 Agent'),
        folder: b('No agent workspace binding', '未绑定任何 Agent 工作区'),
        policy: b('Independent Matrix power levels · Agent cannot hold room keys', '独立 Matrix 权限级别 · Agent 无法持有房间密钥')
      }
    ]
  },
  stack: {
    chip: b('Pure Rust Stack · Self-Hostable', '纯 Rust 全栈 · 可自主托管'),
    title: b('One native desktop client. One integrated Rust server', '一个原生桌面端，一个集成 Rust 服务端'),
    body: b(
      'Skip Electron bloat and multi-service sprawl. Hagency Desktop renders on GPU via Makepad; Hagency Server embeds Palpo Matrix, Pasion OAuth/PKCE, and the management control plane in one Rust binary backed by three isolated PostgreSQL databases.',
      '告别 Electron 内存膨胀与繁琐微服务拼装。Hagency Desktop 基于 Makepad 原生 GPU 渲染；Hagency Server 用单个 Rust 进程内嵌 Palpo Matrix、Pasion 认证与管理控制面，以三个独立 PostgreSQL 数据库隔离数据边界。'
    ),
    tags: ['Rust 1.98+', 'Makepad GPU UI', 'Palpo Matrix', 'Pasion OAuth/PKCE', 'ACP v1 · OUP · MCP', 'Apache-2.0'],
    svg: {
      boundary: b('OWNER MACHINE · CREDENTIALS NEVER LEAVE', '所有者本机 · 凭据绝不外传'),
      desktop: b('Desktop', '桌面客户端'),
      desktopSub: 'Makepad GPU',
      server: b('Hagency Server', 'Hagency 服务端'),
      serverSub: b('Palpo · Pasion · 3 DBs', 'Palpo · Pasion · 三库隔离'),
      daemon: b('Owner Daemon', '所有者守护进程'),
      daemonSub: b('Local Custody & Ledger', '本地托管与账本'),
      clis: b('4 Local CLIs', '4 大本地 CLI'),
      clisSub: 'Codex · Claude · Octos · agy',
      edgeMatrix: 'Matrix E2EE',
      edgePoll: 'poll-v6',
      edgeStdio: 'stdio / ACP'
    }
  }
};

export interface TraceEventItem {
  kind: 'SYNC' | 'AUTH' | 'EXEC' | 'RECEIPT';
  time: string;
  fnName: string;
  detail: string;
}

export interface SandboxStep {
  phase: string;
  activeNodes: ('member' | 'room' | 'server' | 'daemon' | 'cli')[];
  activeEdges: number[]; // 0: member-room, 1: room-server, 2: server-daemon (crosses boundary), 3: daemon-cli
  roomAuthor: string;
  roomBadge: Text;
  roomMessage: Text;
  traceEvents: TraceEventItem[];
  custody: Text;
  boundary: Text;
  transport: string;
}

export interface SandboxScenario {
  id: string;
  num: string;
  kicker: Text;
  title: Text;
  summary: Text;
  steps: SandboxStep[];
}

export const sandboxData = {
  eyebrow: b('02 / LIVE TRUST-BOUNDARY SIMULATOR', '02 / 实时信任边界与执行演练'),
  title: b('Trace every turn across the local custody line.', '追踪每轮任务如何跨越本机托管防线。'),
  lead: b(
    'Step through four real developer workflows. See what crosses the encrypted Matrix network versus what stays sealed inside the owner’s machine.',
    '交互演练四个真实开发者场景：清晰区分哪些加密事件流经 Matrix 网络，哪些凭据与沙箱执行被牢牢封在所有者本机内。'
  ),
  zoneNetwork: b('ENCRYPTED NETWORK ZONE', '加密网络域'),
  zoneLocal: b('OWNER MACHINE · LOCAL CUSTODY ZONE', '所有者本机 · 本地托管域'),
  firewallText: b('0 KEYS CROSS', '零密钥越界'),
  playLabel: b('Auto-play', '自动演练'),
  pauseLabel: b('Pause', '暂停'),
  nextLabel: b('Next', '下一步'),
  resetLabel: b('Reset', '重置'),
  roomPanelTitle: b('Encrypted Room & Desktop', '加密房间与客户端视图'),
  tracePanelTitle: b('Rust Runtime & Ledger Trace', 'Rust 运行时与账本轨迹'),
  traceTag: b('LOCAL ENGINE', '本地引擎'),
  nodes: {
    member: { title: b('Team Desktop', '成员桌面端'), sub: 'Makepad + Matrix SDK' },
    room: { title: b('E2EE Room', '端到端加密房间'), sub: 'm.room.encrypted' },
    server: { title: b('Hagency Server', 'Hagency Server'), sub: 'Palpo + Pasion + Ledger' },
    daemon: { title: b('Owner Daemon', '所有者守护进程'), sub: b('Policy & Custody', '策略与凭据托管') },
    cli: { title: b('Sandboxed CLI', '沙箱本地 CLI'), sub: 'Codex / Claude / Octos / agy' }
  },
  scenarios: [
    {
      id: 'autodiscover',
      num: '01',
      kicker: b('ZERO-CONFIG START', '零配置启动'),
      title: b('Auto-discover CLIs & first E2EE turn', '自动发现本机 CLI 与首次对话'),
      summary: b('Finder launch -> scan local bins -> reuse CLI sign-in', '桌面图标启动 -> 扫描常用路径 -> 直接复用登录态'),
      steps: [
        {
          phase: '01 / 03',
          activeNodes: ['daemon', 'cli'],
          activeEdges: [3],
          roomAuthor: 'Owner Daemon',
          roomBadge: b('AUTO-DISCOVER', '自动发现'),
          roomMessage: b(
            'Launched from Finder with minimal OS PATH. Daemon scans ~/.local/bin, Homebrew, nvm/volta, WinGet, and app bundles—finding signed-in Codex, Claude Code, Octos, and Antigravity.',
            '从访达以系统精简 PATH 启动。守护进程自动扫描 ~/.local/bin、Homebrew、nvm/volta、WinGet 与应用包，发现已登录的 Codex、Claude Code、Octos 与 Antigravity。'
          ),
          traceEvents: [
            { kind: 'SYNC', time: '00.01s', fnName: 'search_binary_candidates()', detail: 'resolved 4 binaries (codex, claude, octos, agy)' },
            { kind: 'AUTH', time: '00.08s', fnName: 'connection_state()', detail: 'state=Auto · reusing ~/.codex & ~/.gemini/antigravity-cli' }
          ],
          custody: b('4 Local Sign-Ins', '4 个本地登录态'),
          boundary: b('0 Keys Copied', '0 次密钥拷贝'),
          transport: 'Local UDS'
        },
        {
          phase: '02 / 03',
          activeNodes: ['member', 'room', 'server'],
          activeEdges: [0, 1],
          roomAuthor: '@alex (Owner)',
          roomBadge: b('PRIVATE E2EE', '私密端到端加密'),
          roomMessage: b(
            'Opens New Local Agent: UI auto-probes and lands directly on signed-in Antigravity (agy). Sends the first task inside the private encrypted conversation.',
            '打开“新建本地 Agent”：界面自动探测并直接停在已登录的 Antigravity（agy），在所有者私聊中发出第一条加密任务。'
          ),
          traceEvents: [
            { kind: 'SYNC', time: '00.42s', fnName: 'm.room.encrypted', detail: 'room=!priv_agy:river · sender=@alex' },
            { kind: 'AUTH', time: '00.51s', fnName: 'server::admit_turn', detail: 'owner_confirmed=true · generation=1' }
          ],
          custody: b('Owner Private', '所有者私密'),
          boundary: b('Matrix E2EE Sync', 'Matrix 端到端同步'),
          transport: 'Matrix E2EE'
        },
        {
          phase: '03 / 03',
          activeNodes: ['server', 'daemon', 'cli'],
          activeEdges: [2, 3],
          roomAuthor: 'agy-studio (Agent)',
          roomBadge: b('ACP V1 SANDBOX', 'ACP V1 沙箱'),
          roomMessage: b(
            'Executes inside agy ACP stdio sandbox with telemetry disabled, streams progress into the room, and posts the final expanded reply with observed usage.',
            '在关闭遥测的 agy ACP stdio 沙箱中执行，流式同步进度卡片，并以默认展开形式回复完整结果。'
          ),
          traceEvents: [
            { kind: 'EXEC', time: '01.18s', fnName: 'acp::session/prompt', detail: 'model="gemini-2.5-pro" · effort="high" · sandbox=true' },
            { kind: 'RECEIPT', time: '04.60s', fnName: 'settlement::record', detail: 'status="completed" · usage_observed=true' }
          ],
          custody: b('agy Keychain', '本机 agy 钥匙串'),
          boundary: b('ACP --sandbox', 'ACP 原生沙箱'),
          transport: 'ACP v1 / stdio'
        }
      ]
    },
    {
      id: 'pool-grant',
      num: '02',
      kicker: b('SHARED CAPACITY', '共享算力池'),
      title: b('Team resource pool & owner approval', '团队共享资源池与所有者审批'),
      summary: b('Inline user search -> quota lease -> container isolation', '光标下内联搜人 -> 签发限额租约 -> 容器隔离执行'),
      steps: [
        {
          phase: '01 / 03',
          activeNodes: ['member', 'room', 'server'],
          activeEdges: [0, 1],
          roomAuthor: '@maya (Teammate)',
          roomBadge: b('POOL REQUEST', '资源池申请'),
          roomMessage: b(
            'Requests a shared Claude Code Agent from @alex’s team pool (200k weekly token ceiling). Owner sees the verified candidate inline below the cursor and clicks Add.',
            '向 @alex 的团队资源池申请共享 Claude Code Agent（每周 20 万 token 上限）。所有者在光标下方直接看到经验证的候选人并一键添加。'
          ),
          traceEvents: [
            { kind: 'AUTH', time: '00.12s', fnName: 'grant::request', detail: 'pool="claude-team" · ceiling=200000 · applicant="@maya"' },
            { kind: 'SYNC', time: '00.28s', fnName: 'owner::confirm_grant', detail: 'device_verified=true · auth_window_ms=120000' }
          ],
          custody: b('Owner Confirmed', '所有者已确认'),
          boundary: b('Scoped Grant', '限定范围授权'),
          transport: 'resource-pool-v1'
        },
        {
          phase: '02 / 03',
          activeNodes: ['room', 'server', 'daemon'],
          activeEdges: [1, 2],
          roomAuthor: 'Hagency Server',
          roomBadge: b('POLL-V6 LEASE', 'POLL-V6 租约'),
          roomMessage: b(
            'Teammate mentions the pooled Agent in #release-ops. Server checks room membership, reserves an execution lease, and dispatches to @alex’s online daemon.',
            '成员在 #release-ops 中提及池化 Agent。服务器校验房间成员身份，签发执行租约并派发给 @alex 在线的守护进程。'
          ),
          traceEvents: [
            { kind: 'AUTH', time: '00.64s', fnName: 'poll-v6::claim', detail: 'proto="shared-claude-v4" · epoch=3 · ttl=120s' },
            { kind: 'EXEC', time: '00.89s', fnName: 'claude_workspace::spawn', detail: 'container=true · owner_hooks=false' }
          ],
          custody: b('Zero Key Transfer', '凭据零转移'),
          boundary: b('OCI / Seatbelt', '容器 / Seatbelt'),
          transport: 'poll-v6'
        },
        {
          phase: '03 / 03',
          activeNodes: ['server', 'daemon', 'cli'],
          activeEdges: [2, 3],
          roomAuthor: 'claude-pool (Agent)',
          roomBadge: b('SETTLED', '已对账结算'),
          roomMessage: b(
            'Streams diff summary back into the encrypted room. Owner daemon seals the native session files and posts a durable postpaid usage receipt to the ledger.',
            '将变更摘要回传至加密房间。守护进程密封本地会话文件，并向所有者账本写入可对账的后付费回执。'
          ),
          traceEvents: [
            { kind: 'RECEIPT', time: '06.15s', fnName: 'ledger::settle', detail: 'grant="gr_902" · tokens=18420 · postpaid=true' },
            { kind: 'SYNC', time: '06.22s', fnName: 'm.room.encrypted', detail: 'reply_delivered=true · session_sealed=true' }
          ],
          custody: b('Durable Ledger', '持久对账账本'),
          boundary: b('Session Sealed', '会话已密封'),
          transport: 'Matrix + Ledger'
        }
      ]
    },
    {
      id: 'approval-card',
      num: '03',
      kicker: b('BOUND AUTHORITY', '精细审批边界'),
      title: b('In-room tool approval & questions', '房间内结构化工具审批与反问'),
      summary: b('Shell command pause -> Matrix card -> bound approver', '敏感命令暂停 -> 弹出审批卡片 -> 仅绑定人可放行'),
      steps: [
        {
          phase: '01 / 03',
          activeNodes: ['daemon', 'cli'],
          activeEdges: [3],
          roomAuthor: 'codex-dev (Agent)',
          roomBadge: b('PAUSED · APPROVAL', '挂起待审批'),
          roomMessage: b(
            'Needs to apply a patch and run tests inside the Space’s shared project folder. Runtime halts before running the shell command and emits a structured approval card.',
            '需要在 Space 共享项目目录中应用补丁并运行测试。运行时在执行前主动挂起，发出结构化工具审批请求。'
          ),
          traceEvents: [
            { kind: 'EXEC', time: '01.40s', fnName: 'codex::tool_request', detail: 'op="shell" · cmd="cargo test --lib" · scope="space_ws"' },
            { kind: 'AUTH', time: '01.44s', fnName: 'approval_card::post', detail: 'room="!backend" · required_signer="@alex"' }
          ],
          custody: b('Execution Paused', '执行已挂起'),
          boundary: b('Pre-Exec Gate', '执行前硬门禁'),
          transport: 'Native Card'
        },
        {
          phase: '02 / 03',
          activeNodes: ['member', 'room', 'server'],
          activeEdges: [0, 1],
          roomAuthor: '@alex (Approver)',
          roomBadge: b('APPROVED', '已批准'),
          roomMessage: b(
            'Verifies the exact command, folder scope, and responder identity right inside the Matrix card and clicks Approve. Ordinary chat text cannot spoof this decision.',
            '在 Matrix 卡片中直接核对命令、目录范围与响应者身份并点击批准。普通群聊发言无法冒充结构化审批。'
          ),
          traceEvents: [
            { kind: 'AUTH', time: '03.10s', fnName: 'decision::verify', detail: 'actor="@alex" · device="DEV_M4" · matches_card=true' },
            { kind: 'SYNC', time: '03.18s', fnName: 'server::forward_decision', detail: 'intent_id="apr_771" · outcome="allow_once"' }
          ],
          custody: b('Bound Signer', '绑定决策人'),
          boundary: b('Allow Once', '单次放行'),
          transport: 'Signed Intent'
        },
        {
          phase: '03 / 03',
          activeNodes: ['server', 'daemon', 'cli'],
          activeEdges: [2, 3],
          roomAuthor: 'codex-dev (Agent)',
          roomBadge: b('FILES SHARED', '产物已回传'),
          roomMessage: b(
            'Tests pass (42/42). Agent attaches the diff report to the encrypted room within the 64-file / 64 MiB room-transfer bound and finishes cleanly.',
            '测试全部通过（42/42）。Agent 在 64 文件 / 64 MiB 传输上限内附上变更报告并干净收尾。'
          ),
          traceEvents: [
            { kind: 'EXEC', time: '05.85s', fnName: 'mcp::room_attach', detail: 'files=1 · bytes=14820 · limit_bytes=67108864' },
            { kind: 'RECEIPT', time: '06.02s', fnName: 'turn::complete', detail: 'approval_receipt="apr_771" · exit_code=0' }
          ],
          custody: b('Audited Receipt', '可审计回执'),
          boundary: b('64 MiB Bound', '64 MiB 上限'),
          transport: 'MCP Room Tools'
        }
      ]
    },
    {
      id: 'isolation',
      num: '04',
      kicker: b('SOVEREIGN CONTROL', '主权与隔离'),
      title: b('Explicit Disconnect & profile isolation', '显式断开与多账号彻底隔离'),
      summary: b('One-click Disconnect -> per-profile fence -> zero bleed', '一键断开 -> 写入账号级隔离标记 -> 切号绝不串号'),
      steps: [
        {
          phase: '01 / 03',
          activeNodes: ['daemon'],
          activeEdges: [],
          roomAuthor: '@alex (Owner)',
          roomBadge: b('DISCONNECTED', '已显式断开'),
          roomMessage: b(
            'Clicks Disconnect on Claude Code for this work profile. Daemon persists a private version-1 disconnected marker inside the owner-scoped state folder.',
            '为当前工作账号点击断开 Claude Code。守护进程在该账号专属私密状态目录写入断开标记，重启后依然保持隔离。'
          ),
          traceEvents: [
            { kind: 'AUTH', time: '00.05s', fnName: 'external::write_disconnected', detail: 'runtime="claude" · disconnected=true' },
            { kind: 'SYNC', time: '00.09s', fnName: 'accounts::list', detail: 'claude omitted for @alex · other runtimes unaffected' }
          ],
          custody: b('Per-Profile Fence', '按账号独立隔离'),
          boundary: b('Persistent Off', '重启保持断开'),
          transport: 'Local Private File'
        },
        {
          phase: '02 / 03',
          activeNodes: ['member', 'room', 'server', 'daemon'],
          activeEdges: [0, 1, 2],
          roomAuthor: 'Account Switcher',
          roomBadge: b('PROFILE SWITCH', '切换账户'),
          roomMessage: b(
            'Switches to a personal Matrix account on a self-hosted Palpo server. Previous owner runtime stops cleanly; new profile syncs with its own crypto store.',
            '切换到自建 Palpo 服务器上的个人 Matrix 账号。前一个账号的本地执行器干净停止，新账号使用完全独立的加密存储同步。'
          ),
          traceEvents: [
            { kind: 'EXEC', time: '00.44s', fnName: 'owner_runtime::suspend', detail: 'prev_account stopped · child_procs=0' },
            { kind: 'SYNC', time: '00.78s', fnName: 'matrix_sdk::sync', detail: 'personal_account · isolated_crypto_store=true' }
          ],
          custody: b('Separate Vaults', '独立加密存储'),
          boundary: b('Zero Bleed', '零跨号泄漏'),
          transport: 'Multi-Profile'
        },
        {
          phase: '03 / 03',
          activeNodes: ['daemon', 'cli'],
          activeEdges: [3],
          roomAuthor: 'Owner Daemon',
          roomBadge: b('RECONNECT READY', '随时可恢复'),
          roomMessage: b(
            'Whenever you want Claude back on the work profile, one click on Connect re-verifies the canonical config folder—no manual JSON editing required.',
            '日后想在工作账号重新启用 Claude，只需一键点击“连接”，守护进程即重新校验本地规范目录并恢复。'
          ),
          traceEvents: [
            { kind: 'AUTH', time: '01.10s', fnName: 'provider::reconnect', detail: 'runtime="claude" · canonical_home_verified=true' },
            { kind: 'RECEIPT', time: '01.15s', fnName: 'connection_state()', detail: 'state=Connected · ready for rooms & pools' }
          ],
          custody: b('Owner Reversible', '所有者随时可逆'),
          boundary: b('Canonical Verify', '规范目录校验'),
          transport: 'Local Control'
        }
      ]
    }
  ] as SandboxScenario[]
};

export const contrastData = {
  eyebrow: b('03 / WHY DEVELOPERS CHOOSE HAGENCY', '03 / 为什么开源开发者选择 Hagency'),
  title: b('Keep local sovereignty. Gain multiplayer collaboration.', '保留本机主权，获得团队多人协作。'),
  lead: b(
    'Cloud bots force you to upload API keys and source code to a closed SaaS. Solo local CLIs keep keys safe but trap work inside one terminal. Hagency bridges both.',
    '云端 SaaS 机器人要求上传 API 密钥与代码，而单机终端 CLI 虽然安全却把协作锁死在个人窗口里。Hagency 打通了两者之间的断层。'
  ),
  columns: [
    {
      id: 'cloud',
      featured: false,
      badge: b('CLOSED CLOUD BOTS', '封闭云端机器人'),
      title: b('Hosted SaaS & Chat Bots', '托管云端 SaaS 机器人'),
      rows: [
        { k: b('Credentials', '模型凭据'), v: b('API keys uploaded to vendor servers', '需将 API 密钥托管到第三方云端'), ok: false },
        { k: b('Collaboration', '团队协作'), v: b('Proprietary chat silo, no federation', '封闭平台孤岛，不支持跨组织联邦'), ok: false },
        { k: b('Capacity Sharing', '算力共享'), v: b('Shared org keys with coarse billing risk', '共用组织密钥，缺乏个人粒度控制'), ok: false },
        { k: b('Runtime Lock-In', '运行时锁定'), v: b('Single vendor model & opaque cloud box', '绑定单一云端黑盒与模型厂商'), ok: false }
      ]
    },
    {
      id: 'solo',
      featured: false,
      badge: b('SOLO LOCAL CLIS', '单兵本地 CLI'),
      title: b('Terminal-Only Coding Agents', '纯单机终端编程工具'),
      rows: [
        { k: b('Credentials', '模型凭据'), v: b('Stays local inside your own machine', '凭据安全保留在个人电脑本地'), ok: true },
        { k: b('Collaboration', '团队协作'), v: b('Single-player terminal; copy-paste to share', '单人终端孤岛，靠复制粘贴同步团队'), ok: false },
        { k: b('Capacity Sharing', '算力共享'), v: b('No safe way to lend quota to teammates', '无法安全把闲置额度借给队友使用'), ok: false },
        { k: b('Audit & Approvals', '审批与对账'), v: b('No shared room approvals or quota ledger', '缺少团队房间审批卡片与用量对账'), ok: false }
      ]
    },
    {
      id: 'hagency',
      featured: true,
      badge: b('HAGENCY · OPEN SOURCE', 'HAGENCY · 开源开放'),
      title: b('Encrypted Rooms + Local Custody', '加密协作房间 + 本机托管执行'),
      rows: [
        { k: b('Credentials', '模型凭据'), v: b('Auto-reuses local CLI sign-ins; 0 keys copied', '自动复用本机 CLI 登录态，零密钥拷贝'), ok: true },
        { k: b('Collaboration', '团队协作'), v: b('E2EE Matrix rooms, Spaces & open federation', '端到端加密 Matrix 房间、Space 与跨服联邦'), ok: true },
        { k: b('Capacity Sharing', '算力共享'), v: b('Owner-approved pools with sandbox & ledger', '所有者审批资源池 + 容器沙箱 + 后付费账本'), ok: true },
        { k: b('Open Rust Stack', '纯 Rust 栈'), v: b('Native Makepad GPU app + 1-process Palpo server', 'Makepad 原生桌面 + 单进程 Palpo/Pasion 服务端'), ok: true }
      ]
    }
  ]
};

export interface CodeLine {
  kind: 'comment' | 'cmd' | 'blank';
  text: Text;
}

export interface QuickstartTab {
  id: string;
  label: Text;
  caption: Text;
  lines: CodeLine[];
}

export const quickstartData = {
  eyebrow: b('06 / OPEN-SOURCE DEVELOPER ADOPTION', '06 / 开源开发者快速上手'),
  title: b('Launch your first encrypted Agent in minutes.', '几分钟内，启动你的第一个加密 Agent。'),
  lead: b(
    'Download the verified v0.5.0-rc.22 Desktop build, deploy the single-process Rust Server via Docker, or build straight from source.',
    '下载附带 SHA256 校验的 v0.5.0-rc.22 桌面端，用 Docker 拉起单进程 Rust 服务端，或直接克隆源码参与开发。'
  ),
  tabs: [
    {
      id: 'desktop',
      label: b('Desktop v0.5.0-rc.22', '桌面端 v0.5.0-rc.22'),
      caption: b('Download macOS ARM64 DMG + verify SHA256 checksum', '下载 macOS ARM64 安装包并校验 SHA256'),
      lines: [
        { kind: 'comment', text: b('# 1. Download Desktop v0.5.0-rc.22 (Apple Silicon) & verify SHA256', '# 1. 下载 Desktop v0.5.0-rc.22（Apple Silicon）并校验 SHA256') },
        { kind: 'cmd', text: b('curl -fsSLO https://github.com/hagency-org/hagency-desktop/releases/download/v0.5.0-rc.22/hagency-desktop-macos-arm64.dmg', 'curl -fsSLO https://github.com/hagency-org/hagency-desktop/releases/download/v0.5.0-rc.22/hagency-desktop-macos-arm64.dmg') },
        { kind: 'cmd', text: b('curl -fsSLO https://github.com/hagency-org/hagency-desktop/releases/download/v0.5.0-rc.22/SHA256SUMS.txt', 'curl -fsSLO https://github.com/hagency-org/hagency-desktop/releases/download/v0.5.0-rc.22/SHA256SUMS.txt') },
        { kind: 'cmd', text: b('shasum -a 256 -c SHA256SUMS.txt --ignore-missing', 'shasum -a 256 -c SHA256SUMS.txt --ignore-missing') },
        { kind: 'blank', text: b('', '') },
        { kind: 'comment', text: b('# 2. Ensure any local CLI is signed in (auto-discovered on launch)', '# 2. 确保本机至少已登录一个编程 CLI（启动时自动发现）') },
        { kind: 'cmd', text: b('codex login   # or: claude / octos / agy', 'codex login   # 或使用已登录的 claude / octos / agy') }
      ]
    },
    {
      id: 'server',
      label: b('Self-Host Server (Docker)', '自建服务端（Docker）'),
      caption: b('One Rust process embedding Palpo Matrix, Pasion OAuth & management UI', '单个 Rust 进程内嵌 Palpo Matrix、Pasion 认证与管理后台'),
      lines: [
        { kind: 'comment', text: b('# 1. Clone the integrated Rust server repository', '# 1. 克隆单进程 Rust 服务端仓库') },
        { kind: 'cmd', text: b('git clone https://github.com/hagency-org/hagency-server.git && cd hagency-server', 'git clone https://github.com/hagency-org/hagency-server.git && cd hagency-server') },
        { kind: 'blank', text: b('', '') },
        { kind: 'comment', text: b('# 2. Initialize domain config (3 isolated PostgreSQL databases) & build', '# 2. 生成域名配置（三个独立 PostgreSQL 数据库）并构建镜像') },
        { kind: 'cmd', text: b('just init-docker --origin https://matrix.example.org --server-name matrix.example.org', 'just init-docker --origin https://matrix.example.org --server-name matrix.example.org') },
        { kind: 'cmd', text: b('just db-up && just docker-build', 'just db-up && just docker-build') },
        { kind: 'blank', text: b('', '') },
        { kind: 'comment', text: b('# 3. Bootstrap administrator password & start the server', '# 3. 创建受保护的初始管理员密码并启动服务') },
        { kind: 'cmd', text: b('umask 077 && mkdir -p secrets && openssl rand -base64 32 > secrets/admin-password', 'umask 077 && mkdir -p secrets && openssl rand -base64 32 > secrets/admin-password') },
        { kind: 'cmd', text: b('docker compose up -d server', 'docker compose up -d server') }
      ]
    },
    {
      id: 'source',
      label: b('Build from Source', '源码构建与贡献'),
      caption: b('Native Rust + Makepad GPU workspace (no Electron)', '原生 Rust + Makepad GPU 工程（零 Electron 运行时）'),
      lines: [
        { kind: 'comment', text: b('# 1. Clone Hagency Desktop (Makepad client + owner-daemon)', '# 1. 克隆 Hagency Desktop（Makepad 客户端与本地守护进程）') },
        { kind: 'cmd', text: b('git clone https://github.com/hagency-org/hagency-desktop.git && cd hagency-desktop', 'git clone https://github.com/hagency-org/hagency-desktop.git && cd hagency-desktop') },
        { kind: 'blank', text: b('', '') },
        { kind: 'comment', text: b('# 2. Prepare pinned Makepad sources & run native check', '# 2. 同步固定版本 Makepad 依赖并检查工程') },
        { kind: 'cmd', text: b('bash .jit/sources.sh && cargo check --locked --features agent_chat', 'bash .jit/sources.sh && cargo check --locked --features agent_chat') },
        { kind: 'blank', text: b('', '') },
        { kind: 'comment', text: b('# 3. Inspect CLI auto-discovery & ACP v1 under crates/hagency-client/native/', '# 3. CLI 自动发现与 Antigravity ACP v1 实现在 crates/hagency-client/native/') }
      ]
    }
  ] as QuickstartTab[]
};
