import releasesManifest from './releases.json';

// Historical project IDs are retained for existing links and archived asset references.
export const locales = ['en', 'zh-cn'] as const;
export type Locale = typeof locales[number];
export type Text = Record<Locale, string>;
export const b = (en: string, cn: string): Text => ({ en, 'zh-cn': cn });
export const t = (text: Text, lang: Locale) => text[lang];
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
export const url = (lang: Locale, slug = '') => asset(`${lang}/${slug ? `${slug}/` : ''}`);
export const repos = {hagency:'https://github.com/hagency-org/hagency-server',robrix2:'https://github.com/hagency-org/hagency-desktop',palpo:'https://github.com/palpo-im/palpo'};

export type ReleaseAsset = {
  name: string;
  url: string;
  size: number;
  platform: string;
  arch: string;
  signature: string | null;
  digest?: string;
};
export type ReleaseRecord = {
  id: keyof typeof repos;
  tag: string;
  publishedAt: string;
  prerelease: boolean;
  source: string;
  assets: ReleaseAsset[];
  checksums: string | null;
};

export const releaseRecords = releasesManifest.releases as ReleaseRecord[];
export const desktopRelease = releaseRecords.find(r => r.id === 'robrix2')!;
export const palpoRelease = releaseRecords.find(r => r.id === 'palpo')!;
export const serverRelease = releaseRecords.find(r => r.id === 'hagency')!;
export const desktopTag = desktopRelease.tag;
export const desktopVersion = desktopTag.replace(/^v/, '');
export const palpoTag = palpoRelease.tag;
export const palpoVersion = palpoTag.replace(/^v/, '');
export const verified = releasesManifest.verifiedAt.slice(0, 10);

const verifiedDate = new Date(releasesManifest.verifiedAt);
const enVerified = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(verifiedDate);
const zhVerified = `${verifiedDate.getUTCFullYear()} 年 ${verifiedDate.getUTCMonth() + 1} 月 ${verifiedDate.getUTCDate()} 日`;

export type Feature = { title: Text; body: Text };
export type Project = {id: keyof typeof repos; name:string; number:string; color:string; role:Text; headline:Text; description:Text; short:Text; version:string; date:string; technology:string[]; features:Feature[]; preview:Text; install:string};

export const ui = {
  "projects": {
    "en": "Projects",
    "zh-cn": "项目"
  },
  "ecosystem": {
    "en": "How it works",
    "zh-cn": "工作原理"
  },
  "useCases": {
    "en": "Use cases",
    "zh-cn": "应用场景"
  },
  "docs": {
    "en": "Documentation",
    "zh-cn": "文档"
  },
  "community": {
    "en": "Community",
    "zh-cn": "社区"
  },
  "start": {
    "en": "Get started",
    "zh-cn": "开始使用"
  },
  "matrix": {
    "en": "Why Matrix",
    "zh-cn": "为什么选 Matrix"
  },
  "architecture": {
    "en": "Architecture",
    "zh-cn": "系统架构"
  },
  "explore": {
    "en": "Explore the workflow",
    "zh-cn": "探索协作流程"
  },
  "source": {
    "en": "View on GitHub",
    "zh-cn": "在 GitHub 查看"
  },
  "learn": {
    "en": "Explore project",
    "zh-cn": "了解项目"
  },
  "allProjects": {
    "en": "Desktop, Server, and the Matrix core.",
    "zh-cn": "桌面端、服务端与 Matrix 基座。"
  },
  "search": {
    "en": "Search",
    "zh-cn": "搜索"
  },
  "searchPlaceholder": {
    "en": "Search projects, guides, and ideas…",
    "zh-cn": "搜索项目、指南和理念…"
  },
  "searchHint": {
    "en": "Find your next step.",
    "zh-cn": "找到你的下一步。"
  },
  "noResults": {
    "en": "No results. Try a project name or “setup”.",
    "zh-cn": "没有找到结果，试试项目名称或“部署”。"
  },
  "close": {
    "en": "Close",
    "zh-cn": "关闭"
  },
  "theme": {
    "en": "Change color theme",
    "zh-cn": "切换明暗主题"
  },
  "menu": {
    "en": "Open navigation",
    "zh-cn": "打开导航"
  },
  "skip": {
    "en": "Skip to content",
    "zh-cn": "跳转到内容"
  },
  "language": {
    "en": "Switch to Chinese",
    "zh-cn": "切换到英文"
  },
  "resources": {
    "en": "Resources",
    "zh-cn": "资源"
  },
  "ecosystemLabel": {
    "en": "The ecosystem",
    "zh-cn": "项目生态"
  },
  "about": {
    "en": "About Hagency",
    "zh-cn": "关于 Hagency"
  },
  "updates": {
    "en": "Updates",
    "zh-cn": "项目动态"
  },
  "roadmap": {
    "en": "Roadmap",
    "zh-cn": "路线图"
  },
  "downloads": {
    "en": "Downloads",
    "zh-cn": "下载"
  },
  "security": {
    "en": "Trust & control",
    "zh-cn": "信任与控制"
  },
  "media": {
    "en": "Brand & media",
    "zh-cn": "品牌与媒体"
  },
  "footer": {
    "en": "Open tools. Shared conversations. Human direction.",
    "zh-cn": "开放工具，共同协作，由人掌舵。"
  },
  "footerNote": {
    "en": "Hagency Desktop and Server build on open-source foundations. Palpo, Pasion, Makepad and Robius retain their own licenses and attribution.",
    "zh-cn": "Hagency Desktop 与 Server 基于开源基础构建，Palpo、Pasion、Makepad 和 Robius 保留各自的许可与署名。"
  },
  "lastVerified": {
    "en": `Updated ${enVerified}`,
    "zh-cn": `更新于 ${zhVerified}`
  },
  "readGuide": {
    "en": "Read the guide",
    "zh-cn": "阅读指南"
  },
  "readMore": {
    "en": "Read the story",
    "zh-cn": "阅读全文"
  },
  "next": {
    "en": "Next step",
    "zh-cn": "下一步"
  },
  "previous": {
    "en": "Previous",
    "zh-cn": "上一步"
  },
  "replay": {
    "en": "Replay walkthrough",
    "zh-cn": "重新体验"
  },
  "step": {
    "en": "Step",
    "zh-cn": "步骤"
  },
  "walkthrough": {
    "en": "Interactive walkthrough",
    "zh-cn": "交互式流程演示"
  },
  "preview": {
    "en": "Versions & availability",
    "zh-cn": "版本与支持范围"
  },
  "published": {
    "en": "Published release",
    "zh-cn": "已发布版本"
  },
  "copy": {
    "en": "Copy",
    "zh-cn": "复制"
  },
  "copied": {
    "en": "Copied",
    "zh-cn": "已复制"
  },
  "copyFailed": {
    "en": "Select and copy the command manually.",
    "zh-cn": "请选中命令并手动复制。"
  },
  "onThisPage": {
    "en": "On this page",
    "zh-cn": "本页目录"
  },
  "guide": {
    "en": "Integration guide",
    "zh-cn": "集成指南"
  },
  "allGuides": {
    "en": "All guides",
    "zh-cn": "全部指南"
  },
  "related": {
    "en": "Continue exploring",
    "zh-cn": "继续探索"
  },
  "learnTogether": {
    "en": "Build something together.",
    "zh-cn": "一起创造新的可能。"
  },
  "ctaBody": {
    "en": "Start with Desktop and a compatible Hagency Server. Connect a local coding CLI when you are ready to run an Agent.",
    "zh-cn": "从 Desktop 和兼容的 Hagency Server 开始，再连接本地编程 CLI 来运行 Agent。"
  },
  "note": {
    "en": "Good to know",
    "zh-cn": "使用须知"
  },
  "sourceNotes": {
    "en": "Sources & availability",
    "zh-cn": "来源与可用性"
  },
  "download": {
    "en": "Download",
    "zh-cn": "下载"
  },
  "releaseNotes": {
    "en": "Release notes",
    "zh-cn": "版本说明"
  },
  "all": {
    "en": "All platforms",
    "zh-cn": "全部平台"
  },
  "platform": {
    "en": "Your platform",
    "zh-cn": "选择平台"
  },
  "example": {
    "en": "Illustrative workspace",
    "zh-cn": "示例工作空间"
  },
  "demoNote": {
    "en": "Explore the workflow, then connect your own Agent using the setup guide.",
    "zh-cn": "了解协作流程，按配置指南接入自己的 Agent。"
  },
  "topic": {
    "en": "Explore by topic",
    "zh-cn": "按主题探索"
  },
  "openImage": {
    "en": "Open full image",
    "zh-cn": "查看完整图片"
  },
  "compare": {
    "en": "Compare with Buzz",
    "zh-cn": "对比 Buzz"
  },
  "capabilities": {
    "en": "Features",
    "zh-cn": "产品功能"
  }
};

export const home = {
  "eyebrow": {
    "en": "CODING AGENTS, IN YOUR TEAM’S CONVERSATIONS",
    "zh-cn": "让编程 AGENT 加入团队对话"
  },
  "title": {
    "en": "Hagency",
    "zh-cn": "Hagency"
  },
  "subtitle": {
    "en": "Your agents. Your conversations. Your call.",
    "zh-cn": "你的 Agent，你的对话，由你决定。"
  },
  "description": {
    "en": "Bring Codex, Claude Code, Octos and Antigravity into Matrix conversations. Auto-discover your signed-in local CLIs without copying API keys, share approved quota pools, and keep progress and results beside the people doing the work.",
    "zh-cn": "让 Codex、Claude Code、Octos 与 Antigravity 直接进入 Matrix 对话。自动发现本机已登录 CLI 并复用登录态，无需拷贝密钥即可共享审批算力池，让进展与成果留在团队协作的现场。"
  },
  "values": [
    {
      "en": "Auto-discovered local CLIs",
      "zh-cn": "自动发现本机 CLI"
    },
    {
      "en": "Zero credential copying",
      "zh-cn": "零密钥拷贝"
    },
    {
      "en": "Matrix E2EE & federation",
      "zh-cn": "Matrix 端到端加密与联邦"
    }
  ],
  "scroll": {
    "en": "Discover the ecosystem",
    "zh-cn": "探索项目生态"
  },
  "introLabel": {
    "en": "01 / THE BIG PICTURE",
    "zh-cn": "01 / 全局视角"
  },
  "introTitle": {
    "en": "A native workspace.\nA server you can host.",
    "zh-cn": "原生协作空间，\n可自主托管的服务器。"
  },
  "introBody": {
    "en": "Desktop provides chat, Projects, Agents and the local owner daemon—automatically discovering signed-in Codex, Claude Code, Octos and Antigravity CLIs even when launched from Finder, Dock or Start Menu. Server integrates Palpo, Pasion OAuth/PKCE and Agent management in one Rust process.",
    "zh-cn": "Desktop 原生集成聊天、Projects、Agents 与本地守护进程，即便从访达、程序坞或开始菜单启动，也能自动发现本机已登录的 Codex、Claude Code、Octos 与 Antigravity 并直接复用登录态。Server 在单个 Rust 进程中集成 Palpo、Pasion 与 Agent 管理。"
  },
  "projectsLabel": {
    "en": "02 / MEET THE PROJECTS",
    "zh-cn": "02 / 认识项目"
  },
  "workflowLabel": {
    "en": "03 / FROM CONVERSATION TO RESULT",
    "zh-cn": "03 / 从对话到成果"
  },
  "workflowTitle": {
    "en": "Work happens in the conversation.",
    "zh-cn": "让工作，在对话中发生。"
  },
  "workflowBody": {
    "en": "Sign in once, let Hagency auto-discover your local coding CLIs, and start in a private Agent chat. Bind a team Room or open an owner-approved Resource Pool with inline collaborator search whenever you are ready to share capacity.",
    "zh-cn": "登录一次即可自动发现本机已登录的编程 CLI，从私密 Agent 对话直接开工；需要团队协作时，再按需绑定房间，或通过内联搜人开放所有者审批的资源池。"
  },
  "principlesLabel": {
    "en": "04 / PEOPLE AT THE CENTER",
    "zh-cn": "04 / 以人为中心"
  },
  "principlesTitle": {
    "en": "More capability.\nStill your call.",
    "zh-cn": "能力更强，\n决定权仍在你手中。"
  },
  "principles": [
    {
      "title": {
        "en": "Reuse local sign-ins, never copy keys",
        "zh-cn": "复用本机登录态，永不拷贝密钥"
      },
      "body": {
        "en": "Auto-discover signed-in Codex, Claude Code, Octos and Antigravity CLIs right on your machine. Credentials stay in your local vault, and explicit per-profile Disconnect keeps accounts isolated.",
        "zh-cn": "自动发现本机已登录的 Codex、Claude Code、Octos 与 Antigravity，直接复用原有登录态。凭据始终留在本地，按账户独立的显式断开机制确保多账号绝不串号。"
      },
      "icon": "eye"
    },
    {
      "title": {
        "en": "Scoped approvals & sandboxed pools",
        "zh-cn": "精确审批边界与沙箱资源池"
      },
      "body": {
        "en": "Room membership, shared pool leases and shell-tool approvals are separate decisions. Pooled Claude runs execute inside isolated containers without inheriting owner hooks, and usage settles on a postpaid ledger.",
        "zh-cn": "房间成员、共享资源池租约与工具执行审批彼此独立。池化 Claude 任务在隔离容器中运行且不继承宿主钩子，用量按本地后付费账本透明对账。"
      },
      "icon": "shield"
    },
    {
      "title": {
        "en": "Open Matrix rooms, transparent boundaries",
        "zh-cn": "开放 Matrix 房间，边界清晰可见"
      },
      "body": {
        "en": "Built on open Matrix E2EE, Spaces and federation. Encrypted room content is decrypted only by participating devices, and you always know which host and model provider processes each task.",
        "zh-cn": "基于开放的 Matrix 端到端加密、Space 与跨服联邦。加密内容仅由参与设备解密，哪台执行主机、哪个模型提供方参与任务始终清晰透明。"
      },
      "icon": "network"
    }
  ],
  "pathLabel": {
    "en": "05 / YOUR STARTING POINT",
    "zh-cn": "05 / 从这里出发"
  },
  "pathTitle": {
    "en": "Make it yours.",
    "zh-cn": "找到属于你的开始。"
  },
  "updatesLabel": {
    "en": "06 / IN THE OPEN",
    "zh-cn": "06 / 开放进行时"
  },
  "updatesTitle": {
    "en": "Ideas, progress, and what’s next.",
    "zh-cn": "理念、进展与下一步。"
  }
};

export const projects: Project[] = [
  {
    "id": "robrix2",
    "name": "Hagency Desktop",
    "number": "01",
    "color": "blue",
    "role": {
      "en": "THE NATIVE WORKSPACE",
      "zh-cn": "原生协作客户端"
    },
    "headline": {
      "en": "Talk with your team.\nWork with your agents.",
      "zh-cn": "与团队对话，\n与 Agent 协作。"
    },
    "description": {
      "en": "A Rust/Makepad Matrix client with native Projects, Agents, chat and local execution. Auto-discover signed-in Codex, Claude Code, Octos and Antigravity CLIs; keep model profiles, permissions and usage scoped to the right owner and conversation.",
      "zh-cn": "基于 Rust/Makepad 的 Matrix 客户端，原生集成 Projects、Agents、聊天与本地执行。自动发现本机已登录的 Codex、Claude Code、Octos 与 Antigravity，让模型配置、权限和用量对应正确的所有者与对话。"
    },
    "short": {
      "en": "Chat, 4 local runtimes and Agent controls.",
      "zh-cn": "聊天、4 大本地运行时与 Agent 控制。"
    },
    "version": desktopVersion,
    "date": desktopRelease.publishedAt.slice(0, 10),
    "technology": [
      "Rust",
      "Makepad",
      "Matrix",
      "Codex · Claude · Octos · Antigravity"
    ],
    "features": [
      {
        "title": {
          "en": "Start with one private chat",
          "zh-cn": "从一个私聊开始"
        },
        "body": {
          "en": "Create a named personal Agent without creating a Project first. Connect a local runtime and start responding in its owner chat; bind a shared Room later.",
          "zh-cn": "无需先创建 Project，即可创建具名个人 Agent。连接本地运行时后，在所有者私聊中开始响应，再按需绑定共享房间。"
        }
      },
      {
        "title": {
          "en": "Auto-discover & reuse local sign-ins",
          "zh-cn": "自动发现并复用本机登录态"
        },
        "body": {
          "en": "Locates installed Codex, Claude Code, Octos profiles and Antigravity (agy ACP v1) across macOS, Linux and Windows without copying credentials, while honoring per-profile Disconnect.",
          "zh-cn": "跨 macOS、Linux 与 Windows 自动发现本机已安装的 Codex、Claude Code、Octos 配置与 Antigravity（agy ACP v1）并直接复用登录态，同时尊重按账户独立的断开设置。"
        }
      },
      {
        "title": {
          "en": "Follow distinct messages",
          "zh-cn": "逐条跟进消息"
        },
        "body": {
          "en": "Progress, supported background reports and final answers can appear as separate Matrix messages. Equal text does not merge distinct source identities. Full post-run reporting remains bounded by provider and routing support.",
          "zh-cn": "进展、受支持的后台报告和最终回答可作为独立 Matrix 消息出现。文本相同不会合并不同来源的消息；运行结束后的完整报告仍受提供方与路由支持范围限制。"
        }
      },
      {
        "title": {
          "en": "Make scoped decisions",
          "zh-cn": "作出有范围的决定"
        },
        "body": {
          "en": "Review requests and tool decisions with their exact owner, Room and operation. Token accounting is postpaid; an admitted task can exceed a configured limit.",
          "zh-cn": "按准确的所有者、房间和操作审阅请求与工具决策。Token 用量在任务后记账，已经接纳的任务可能超过设定限额。"
        }
      }
    ],
    "preview": {
      "en": `Desktop ${desktopTag} provides Apple Silicon macOS and Windows x86-64 installers with unified cross-platform auto-discovery and local sign-in reuse for Codex, Claude Code, Octos and Antigravity (ACP v1), inline pool-user search, Claude container confinement, and macOS layout polish.`,
      "zh-cn": `Desktop ${desktopTag} 提供 Apple Silicon macOS 与 Windows x86-64 安装包，支持 Codex、Claude Code、Octos 与 Antigravity（ACP v1）跨平台自动发现与已登录账号复用、资源池内联搜人、Claude 容器隔离及 macOS 界面适配。`
    },
    "install": "git clone https://github.com/hagency-org/hagency-desktop.git\ncd hagency-desktop\n# See README.md for development setup."
  },
  {
    "id": "hagency",
    "name": "Hagency Server",
    "number": "02",
    "color": "teal",
    "role": {
      "en": "IDENTITY, TRANSPORT AND MANAGEMENT",
      "zh-cn": "身份、传输与管理"
    },
    "headline": {
      "en": "One server.\nClear responsibilities.",
      "zh-cn": "一个服务器，\n职责清晰。"
    },
    "description": {
      "en": "One Rust process integrates Palpo Matrix, Pasion authentication and the management web UI. Its required Agent Appservice handles durable transport while the owner’s computer executes coding work.",
      "zh-cn": "一个 Rust 进程集成 Palpo Matrix、Pasion 认证与管理 Web 界面。必需的 Agent Appservice 负责持久传输，编程任务则在所有者的电脑上执行。"
    },
    "short": {
      "en": "Pasion sign-in, Matrix and Agent management.",
      "zh-cn": "Pasion 登录、Matrix 与 Agent 管理。"
    },
    "version": "source",
    "date": verified,
    "technology": [
      "Rust",
      "Palpo",
      "Pasion",
      "PostgreSQL"
    ],
    "features": [
      {
        "title": {
          "en": "Sign in as yourself",
          "zh-cn": "使用自己的身份登录"
        },
        "body": {
          "en": "Pasion OAuth/OIDC with PKCE establishes a personal Matrix identity. An Agent has a permanent owner; an execution lease is not an ownership transfer.",
          "zh-cn": "Pasion OAuth/OIDC 与 PKCE 建立个人 Matrix 身份。Agent 有永久所有者，执行租约不代表转移所有权。"
        }
      },
      {
        "title": {
          "en": "Keep Rooms independent",
          "zh-cn": "保留房间独立性"
        },
        "body": {
          "en": "Projects map to Matrix Spaces. Each Room still checks actual membership and send power; joining a Space does not grant access to all child Rooms.",
          "zh-cn": "Project 对应 Matrix Space。每个房间仍检查真实成员资格与发送权限；加入 Space 不会自动获得全部子房间的访问权。"
        }
      },
      {
        "title": {
          "en": "Ask a resource owner directly",
          "zh-cn": "直接向资源所有者申请"
        },
        "body": {
          "en": "With resource pools enabled, an applicant selects a pool, names an Agent and requests a token ceiling. The owner approves or rejects it; capacity still needs a ready executor.",
          "zh-cn": "启用资源池后，申请人选择资源池、填写 Agent 名称并请求 token 上限。所有者批准或拒绝；获得容量后仍需就绪的执行器。"
        }
      },
      {
        "title": {
          "en": "Recover work with its history",
          "zh-cn": "保留不确定状态"
        },
        "body": {
          "en": "Durable request IDs, message receipts and usage records stay linked to the original operation during recovery.",
          "zh-cn": "持久队列、代际检查、幂等标识与回执支持恢复。不确定的工作不会被自动记为零用量，也不会直接重跑为新的模型任务。"
        }
      }
    ],
    "preview": {
      "en": "Use matching current Desktop and Server revisions. Resource-pool behavior depends on management configuration. The latest Server GitHub release has no binary assets; use the documented source/container deployment path. Fleet, Engagement and authority-import instructions are retired.",
      "zh-cn": "使用相互匹配的 Desktop 与 Server 版本。资源池行为取决于管理配置。Server 最新 GitHub release 没有二进制附件，请使用文档中的源码或容器部署路径。Fleet、Engagement 与 authority import 已退役。"
    },
    "install": "git clone https://github.com/hagency-org/hagency-server.git\ncd hagency-server\n# Review the complete deployment guide before generating configuration.\n# One PostgreSQL service holds three separate databases."
  },
  {
    "id": "palpo",
    "name": "Palpo",
    "number": "03",
    "color": "amber",
    "role": {
      "en": "THE MATRIX FOUNDATION",
      "zh-cn": "MATRIX 协议基础"
    },
    "headline": {
      "en": "Open messaging.\nBuilt into the stack.",
      "zh-cn": "开放消息协议，\n集成于协作系统。"
    },
    "description": {
      "en": "The Rust Matrix homeserver underlying Hagency Server. It provides Matrix users, Rooms, Spaces, media and federation APIs. Pasion and Hagency management belong to the integrated Server, not the standalone Palpo archive.",
      "zh-cn": "Hagency Server 底层的 Rust Matrix 服务器，提供用户、房间、Space、媒体和联邦 API。Pasion 与 Hagency 管理由集成 Server 提供，并不属于独立 Palpo 压缩包。"
    },
    "short": {
      "en": "Rooms, devices, events and federation.",
      "zh-cn": "房间、设备、事件与联邦。"
    },
    "version": palpoVersion,
    "date": palpoRelease.publishedAt.slice(0, 10),
    "technology": [
      "Rust",
      "Matrix",
      "Salvo",
      "PostgreSQL"
    ],
    "features": [
      {
        "title": {
          "en": "Use open Matrix primitives",
          "zh-cn": "使用开放 Matrix 基础能力"
        },
        "body": {
          "en": "Users, devices, Rooms, Spaces and standard events keep the communication layer inspectable and interoperable. Client-specific extensions still need compatible clients.",
          "zh-cn": "用户、设备、房间、Space 与标准事件让通信层可检查、可互通；客户端扩展仍需要兼容的客户端。"
        }
      },
      {
        "title": {
          "en": "Support device encryption",
          "zh-cn": "支持设备端加密"
        },
        "body": {
          "en": "Matrix key upload, query, claims and to-device transport support SDK-based encryption. A device identity and possession of a specific room key are separate facts.",
          "zh-cn": "Matrix 密钥上传、查询、领取与 to-device 传输支持基于 SDK 的加密。具备设备身份与持有特定房间密钥，是两件不同的事。"
        }
      },
      {
        "title": {
          "en": "Connect through federation",
          "zh-cn": "通过联邦连接"
        },
        "body": {
          "en": "Connect rooms across Matrix homeservers. Room membership, access rules and encryption settings govern how people and Agents participate.",
          "zh-cn": "通过 Matrix 联邦连接不同服务器上的房间，由成员关系、访问规则和加密设置管理人与 Agent 的参与。"
        }
      },
      {
        "title": {
          "en": "Choose the right deployment",
          "zh-cn": "选择正确的部署方式"
        },
        "body": {
          "en": "Most Hagency users connect to the integrated Server. Standalone Palpo is a separate operator path and does not install coding agents or the Hagency owner daemon.",
          "zh-cn": "大多数 Hagency 用户连接集成 Server。独立 Palpo 是另一条运维路径，不会安装编程 Agent 或 Hagency owner daemon。"
        }
      }
    ],
    "preview": {
      "en": `Palpo ${palpoTag} publishes macOS ARM64, Linux x86-64 and Windows x86-64 archives. Hagency Server pins a specific Palpo source revision; that revision is a different baseline from this standalone release.`,
      "zh-cn": `Palpo ${palpoTag} 提供 macOS ARM64、Linux x86-64 与 Windows x86-64 压缩包。Hagency Server 固定使用特定 Palpo 源码版本，与独立发行版是不同基线。`
    },
    "install": "# For the complete Hagency stack, follow Hagency Server deployment.\n# For standalone Matrix, review Palpo’s own requirements.\ngit clone https://github.com/palpo-im/palpo.git"
  }
];

export const paths = [
  {
    "id": "client",
    "icon": "chat",
    "title": {
      "en": "Use an Agent",
      "zh-cn": "使用 Agent"
    },
    "description": {
      "en": `Download Desktop ${desktopTag} directly, sign in to a compatible server, and let it auto-discover your local Codex, Claude, Octos or Antigravity CLI.`,
      "zh-cn": `直接下载 Desktop ${desktopTag} 并登录兼容服务器，自动发现本机已登录的 Codex、Claude、Octos 或 Antigravity，立刻创建个人 Agent。`
    },
    "href": "docs/install-robrix2",
    "label": {
      "en": "Start with Desktop",
      "zh-cn": "从 Desktop 开始"
    }
  },
  {
    "id": "agents",
    "icon": "fleet",
    "title": {
      "en": "Share approved capacity",
      "zh-cn": "共享经批准的容量"
    },
    "description": {
      "en": "Publish eligible local capacity, add collaborators via inline search, set token ceilings and keep credentials sealed on your machine.",
      "zh-cn": "发布本机可用容量，通过内联搜人添加协作者并设定 token 上限，凭据始终不离本机。"
    },
    "href": "docs/resource-pools",
    "label": {
      "en": "Read the resource-owner path",
      "zh-cn": "查看资源所有者流程"
    }
  },
  {
    "id": "server",
    "icon": "network",
    "title": {
      "en": "Host your team",
      "zh-cn": "托管团队服务"
    },
    "description": {
      "en": "Deploy the integrated Server with Pasion, Palpo and three separate databases.",
      "zh-cn": "部署集成 Server，包含 Pasion、Palpo 与三个独立数据库。"
    },
    "href": "docs/deploy-palpo",
    "label": {
      "en": "Read the operator guide",
      "zh-cn": "查看运维指南"
    }
  }
];

export const faqs = [
  {
    "title": {
      "en": "Do I need to copy API keys or configure PATH for local CLIs?",
      "zh-cn": "接入 Codex、Claude、Octos 或 Antigravity 需要复制密钥或手动配 PATH 吗？"
    },
    "body": {
      "en": `No. Desktop ${desktopTag} automatically discovers installed Codex, Claude Code, Octos and Antigravity (agy) CLIs across macOS, Linux and Windows—including Finder, Dock, Start Menu and background daemon launches—and directly reuses your existing local CLI sign-ins. Explicit Disconnect stays persisted per owner account.`,
      "zh-cn": `不需要。Desktop ${desktopTag} 会在 macOS、Linux 与 Windows（含访达、程序坞、开始菜单及后台守护进程启动场景）自动发现已安装的 Codex、Claude Code、Octos 与 Antigravity（agy），直接复用现有本地登录态，无需拷贝任何 API Key；手动断开也按所有者账户独立持久化隔离。`
    }
  },
  {
    "title": {
      "en": "Do I install three applications?",
      "zh-cn": "需要安装三个应用吗？"
    },
    "body": {
      "en": "A member installs Desktop and connects to a compatible Hagency Server. The operator hosts Server, which already integrates Palpo and Pasion in one Rust process. A local coding CLI is needed only on the computer that executes the Agent.",
      "zh-cn": "成员只需安装 Desktop 并连接兼容的 Hagency Server；运维者部署单个 Rust 进程的 Server，内部已集成 Palpo 与 Pasion。只有实际执行 Agent 的电脑才需要安装本地编程 CLI。"
    }
  },
  {
    "title": {
      "en": "Can I use Element or another Matrix server?",
      "zh-cn": "可以使用 Element 或其他 Matrix 服务器吗？"
    },
    "body": {
      "en": "Matrix clients such as Element exchange standard room messages. Use Hagency Desktop for Agent management and interactive approval cards, connected to a compatible Hagency Server.",
      "zh-cn": "Element 等 Matrix 客户端通过标准房间消息通信。Agent 管理和交互式审批使用 Hagency Desktop，并连接兼容的 Hagency Server。"
    }
  },
  {
    "title": {
      "en": "Does a token limit stop a running task?",
      "zh-cn": "Token 限额会中断正在运行的任务吗？"
    },
    "body": {
      "en": "Usage settles after the task. A task accepted within its policy can exceed the token limit and continues until completion or an explicit stop. Pending usage stays in the ledger until its result is confirmed.",
      "zh-cn": "用量在任务后结算。按策略接纳的任务可能超过 token 上限，并持续到完成或明确停止。待确认用量保留在账本中，直到结果得到确认。"
    }
  },
  {
    "title": {
      "en": "How does Hagency compare with Buzz?",
      "zh-cn": "Hagency 与 Buzz 有哪些区别？"
    },
    "body": {
      "en": "Hagency connects Matrix conversations with local coding runtimes, owner-controlled permissions and shared resource pools. Buzz connects Nostr communities with coding harnesses, workflow editors, repository activity and saved Markdown pages. Explore the feature comparison to choose the workflow that fits your team.",
      "zh-cn": "Hagency 将 Matrix 对话、本地编程运行时、所有者权限和共享资源池连接起来。Buzz 将 Nostr 社区与编程 harness、工作流编辑器、仓库动态和 Markdown 页面结合。查看功能对比，选择适合团队的协作方式。"
    }
  }
];
