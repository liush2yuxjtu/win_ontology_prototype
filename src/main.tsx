import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  Bell,
  Bot,
  Boxes,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Clock3,
  Database,
  FileText,
  Filter,
  FolderKanban,
  GitBranch,
  LayoutDashboard,
  Maximize2,
  MessageSquareText,
  Moon,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Plus,
  Search,
  Send,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Upload,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import "./styles.css";

type ViewId =
  | "chat"
  | "history"
  | "config"
  | "assets"
  | "analytics"
  | "ontology"
  | "editor"
  | "agent"
  | "dispatch"
  | "messages"
  | "help";

type NavItem = {
  id: ViewId;
  label: string;
  icon: string;
  hint: string;
};

type Message = {
  id: string;
  from: "user" | "assistant" | "tool";
  title?: string;
  text: string;
};

type NodeStatus = "stable" | "review" | "new";

type OntologyNode = {
  id: string;
  label: string;
  level: "L1" | "L2" | "L3" | "L4";
  status: NodeStatus;
  x: number;
  y: number;
  owner: string;
  confidence: number;
};

type Asset = {
  name: string;
  type: "Skill" | "Tool" | "Dataset" | "Agent";
  updated: string;
  status: "Ready" | "Draft" | "Review";
};

const navItems: NavItem[] = [
  {
    id: "chat",
    label: "新建对话",
    icon: "/sidebar-icons/new-chat.png",
    hint: "Start a fresh ontology request",
  },
  {
    id: "history",
    label: "历史对话",
    icon: "/sidebar-icons/history-chats.png",
    hint: "Review saved threads",
  },
  {
    id: "config",
    label: "配置中心",
    icon: "/sidebar-icons/config-center.png",
    hint: "Tune models, tools, and runtime settings",
  },
  {
    id: "assets",
    label: "资产管理",
    icon: "/sidebar-icons/skill.png",
    hint: "Manage skills, agents, and datasets",
  },
  {
    id: "analytics",
    label: "用量统计",
    icon: "/sidebar-icons/analytics.png",
    hint: "Track usage and quality signals",
  },
  {
    id: "ontology",
    label: "知识图谱",
    icon: "/sidebar-icons/ontology-center.png",
    hint: "Browse the ontology graph",
  },
  {
    id: "editor",
    label: "知识图谱编辑器 · 赢家",
    icon: "/sidebar-icons/ontology-center.png",
    hint: "Edit nodes and relationships",
  },
  {
    id: "agent",
    label: "小赢",
    icon: "/sidebar-icons/agent.png",
    hint: "Agent workspace",
  },
  {
    id: "dispatch",
    label: "调度中心",
    icon: "/sidebar-icons/dispatch-center.png",
    hint: "Schedule and monitor tasks",
  },
  {
    id: "messages",
    label: "消息中心",
    icon: "/sidebar-icons/message-center.png",
    hint: "Review notifications",
  },
];

const initialMessages: Message[] = [
  {
    id: "m1",
    from: "user",
    text: "导入一份 FMCG 渠道资料，生成 L1-L4 本体，并标出需要人工确认的关系。",
  },
  {
    id: "m2",
    from: "assistant",
    title: "已生成候选本体",
    text: "我抽取了 42 个节点、76 条关系，并把置信度低于 82% 的节点放入待确认队列。右侧图谱可以继续编辑。",
  },
  {
    id: "m3",
    from: "tool",
    title: "ontology.extract",
    text: "category: 饮料 > 即饮茶 > 无糖茶 > 便利店渠道。新增 6 个属性字段：价格带、包装、温层、陈列、促销、季节性。",
  },
];

const nodes: OntologyNode[] = [
  {
    id: "n1",
    label: "FMCG",
    level: "L1",
    status: "stable",
    x: 8,
    y: 42,
    owner: "strategy",
    confidence: 96,
  },
  {
    id: "n2",
    label: "饮料",
    level: "L2",
    status: "stable",
    x: 29,
    y: 22,
    owner: "category",
    confidence: 94,
  },
  {
    id: "n3",
    label: "便利店",
    level: "L2",
    status: "review",
    x: 30,
    y: 64,
    owner: "channel",
    confidence: 78,
  },
  {
    id: "n4",
    label: "无糖茶",
    level: "L3",
    status: "stable",
    x: 55,
    y: 22,
    owner: "category",
    confidence: 89,
  },
  {
    id: "n5",
    label: "冷柜陈列",
    level: "L3",
    status: "review",
    x: 55,
    y: 66,
    owner: "trade",
    confidence: 74,
  },
  {
    id: "n6",
    label: "500ml PET",
    level: "L4",
    status: "new",
    x: 80,
    y: 18,
    owner: "product",
    confidence: 84,
  },
  {
    id: "n7",
    label: "第二件半价",
    level: "L4",
    status: "new",
    x: 80,
    y: 67,
    owner: "promotion",
    confidence: 81,
  },
];

const edges = [
  ["n1", "n2"],
  ["n1", "n3"],
  ["n2", "n4"],
  ["n3", "n5"],
  ["n4", "n6"],
  ["n5", "n7"],
];

const assets: Asset[] = [
  {
    name: "ontology-extraction",
    type: "Skill",
    updated: "2 min ago",
    status: "Ready",
  },
  {
    name: "fmcg-channel-taxonomy.csv",
    type: "Dataset",
    updated: "18 min ago",
    status: "Review",
  },
  {
    name: "knowledge-graph-auditor",
    type: "Agent",
    updated: "1 hour ago",
    status: "Ready",
  },
  {
    name: "graph-relationship-validator",
    type: "Tool",
    updated: "Today",
    status: "Draft",
  },
  {
    name: "trade-promotion-normalizer",
    type: "Skill",
    updated: "Yesterday",
    status: "Ready",
  },
];

function App() {
  const [view, setView] = useState<ViewId>("chat");
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className={`app ${theme}`}>
      <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        <div className="brand">
          <button
            className="brandLink"
            onClick={() => setView("chat")}
            title="WinBrain"
          >
            <img src="/sidebar-icons/welcome.png" alt="" />
            {!collapsed && <span>WinBrain</span>}
          </button>
          <button
            className="iconButton"
            onClick={() => setCollapsed((value) => !value)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
          </button>
        </div>

        <nav className="navStack" aria-label="Workspace navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`navItem ${view === item.id ? "active" : ""}`}
              onClick={() => setView(item.id)}
              title={item.hint}
            >
              <img src={item.icon} alt="" />
              {!collapsed && <span>{item.label}</span>}
              {!collapsed && (item.id === "config" || item.id === "assets") && (
                <ChevronRight className="navChevron" />
              )}
            </button>
          ))}
        </nav>

        <div className="sidebarFooter">
          <button
            className={`navItem ${view === "help" ? "active" : ""}`}
            onClick={() => setView("help")}
            title="Help center"
          >
            <CircleHelp />
            {!collapsed && <span>帮助中心</span>}
          </button>
          <button
            className="navItem"
            onClick={() => setSettingsOpen(true)}
            title="Settings"
          >
            <img src="/sidebar-icons/settings.png" alt="" />
            {!collapsed && <span>设置</span>}
            {!collapsed && <span className="userBadge">e2e</span>}
          </button>
        </div>
      </aside>

      <main className="main">
        <Header
          view={view}
          theme={theme}
          onTheme={() => setTheme((value) => (value === "light" ? "dark" : "light"))}
          onSettings={() => setSettingsOpen(true)}
        />
        <ViewShell view={view} setView={setView} />
      </main>

      {settingsOpen && (
        <SettingsModal
          theme={theme}
          setTheme={setTheme}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  );
}

function Header({
  view,
  theme,
  onTheme,
  onSettings,
}: {
  view: ViewId;
  theme: "light" | "dark";
  onTheme: () => void;
  onSettings: () => void;
}) {
  const current = navItems.find((item) => item.id === view);
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Ontology workspace prototype</p>
        <h1>{current?.label ?? "帮助中心"}</h1>
      </div>
      <div className="topActions">
        <div className="searchBox">
          <Search />
          <input placeholder="Search nodes, assets, threads" />
        </div>
        <button className="iconButton" onClick={onTheme} title="Toggle theme">
          {theme === "light" ? <Moon /> : <Sun />}
        </button>
        <button className="iconButton" onClick={onSettings} title="Settings">
          <Settings />
        </button>
      </div>
    </header>
  );
}

function ViewShell({
  view,
  setView,
}: {
  view: ViewId;
  setView: React.Dispatch<React.SetStateAction<ViewId>>;
}) {
  if (view === "chat") return <ChatView setView={setView} />;
  if (view === "history") return <HistoryView setView={setView} />;
  if (view === "config") return <ConfigView />;
  if (view === "assets") return <AssetsView />;
  if (view === "analytics") return <AnalyticsView />;
  if (view === "ontology" || view === "editor") return <OntologyView editing={view === "editor"} />;
  if (view === "agent") return <AgentView />;
  if (view === "dispatch") return <DispatchView />;
  if (view === "messages") return <MessagesView />;
  return <HelpView />;
}

function ChatView({
  setView,
}: {
  setView: React.Dispatch<React.SetStateAction<ViewId>>;
}) {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);

  function sendMessage() {
    const cleanDraft = draft.trim();
    if (!cleanDraft || busy) return;
    setMessages((items) => [
      ...items,
      { id: crypto.randomUUID(), from: "user", text: cleanDraft },
    ]);
    setDraft("");
    setBusy(true);
    window.setTimeout(() => {
      setMessages((items) => [
        ...items,
        {
          id: crypto.randomUUID(),
          from: "assistant",
          title: "本体更新完成",
          text: `已根据「${cleanDraft.slice(0, 28)}」更新候选图谱，并新增待审核关系。你可以在知识图谱编辑器里继续确认。`,
        },
      ]);
      setBusy(false);
    }, 900);
  }

  return (
    <section className="workspaceGrid">
      <div className="chatPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Live thread</p>
            <h2>Ontology assistant</h2>
          </div>
          <button className="primaryButton" onClick={() => setView("editor")}>
            <Network />
            Open graph
          </button>
        </div>
        <div className="messageList">
          {messages.map((message) => (
            <article key={message.id} className={`message ${message.from}`}>
              <div className="messageAvatar">
                {message.from === "user" ? <MessageSquareText /> : message.from === "tool" ? <Workflow /> : <Bot />}
              </div>
              <div>
                {message.title && <h3>{message.title}</h3>}
                <p>{message.text}</p>
              </div>
            </article>
          ))}
          {busy && (
            <article className="message assistant">
              <div className="messageAvatar">
                <Bot />
              </div>
              <div>
                <h3>Thinking</h3>
                <div className="typingDots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </article>
          )}
        </div>
        <div className="composer">
          <button className="iconButton" title="Upload source">
            <Upload />
          </button>
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                sendMessage();
              }
            }}
            placeholder="Ask WinBrain to extract, merge, validate, or explain an ontology..."
          />
          <button className="primaryButton sendButton" onClick={sendMessage}>
            <Send />
            Send
          </button>
        </div>
      </div>

      <aside className="artifactPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Artifacts</p>
            <h2>Current output</h2>
          </div>
          <button className="iconButton" title="Expand">
            <Maximize2 />
          </button>
        </div>
        <div className="statStrip">
          <Stat label="Nodes" value="42" />
          <Stat label="Edges" value="76" />
          <Stat label="Review" value="8" />
        </div>
        <MiniGraph />
        <div className="artifactList">
          {["ontology.json", "review-queue.csv", "mapping-notes.md"].map((file) => (
            <button key={file} className="fileRow">
              <FileText />
              <span>{file}</span>
              <ChevronRight />
            </button>
          ))}
        </div>
      </aside>
    </section>
  );
}

function MiniGraph() {
  return (
    <div className="miniGraph" aria-label="Ontology preview">
      {nodes.slice(0, 5).map((node) => (
        <span
          key={node.id}
          className={`miniNode ${node.status}`}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        />
      ))}
      <div className="miniLine lineOne" />
      <div className="miniLine lineTwo" />
      <div className="miniLine lineThree" />
    </div>
  );
}

function OntologyView({ editing }: { editing: boolean }) {
  const [selected, setSelected] = useState(nodes[0]);
  const [filter, setFilter] = useState<"all" | NodeStatus>("all");
  const visibleNodes = nodes.filter((node) => filter === "all" || node.status === filter);

  return (
    <section className="graphLayout">
      <div className="graphCanvasPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">{editing ? "Editable graph" : "Graph browser"}</p>
            <h2>FMCG channel ontology</h2>
          </div>
          <div className="segmented">
            {(["all", "review", "new"] as const).map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="graphToolbar">
          <button className="secondaryButton">
            <Filter />
            Filter
          </button>
          <button className="secondaryButton">
            <GitBranch />
            Validate relationships
          </button>
          {editing && (
            <button className="primaryButton">
              <Plus />
              Add node
            </button>
          )}
        </div>
        <div className="graphCanvas">
          {edges.map(([from, to]) => {
            const source = nodes.find((node) => node.id === from)!;
            const target = nodes.find((node) => node.id === to)!;
            return <GraphEdge key={`${from}-${to}`} source={source} target={target} />;
          })}
          {visibleNodes.map((node) => (
            <button
              key={node.id}
              className={`graphNode ${node.status} ${selected.id === node.id ? "selected" : ""}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              onClick={() => setSelected(node)}
            >
              <span>{node.level}</span>
              {node.label}
            </button>
          ))}
        </div>
      </div>
      <aside className="detailPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Node detail</p>
            <h2>{selected.label}</h2>
          </div>
          <span className={`statusPill ${selected.status}`}>{selected.status}</span>
        </div>
        <dl className="detailList">
          <div>
            <dt>Level</dt>
            <dd>{selected.level}</dd>
          </div>
          <div>
            <dt>Owner</dt>
            <dd>{selected.owner}</dd>
          </div>
          <div>
            <dt>Confidence</dt>
            <dd>{selected.confidence}%</dd>
          </div>
        </dl>
        <label className="field">
          Label
          <input key={selected.id} defaultValue={selected.label} disabled={!editing} />
        </label>
        <label className="field">
          Review note
          <textarea
            key={`${selected.id}-note`}
            defaultValue="Check whether this relationship should be channel-specific or promotion-specific."
            disabled={!editing}
          />
        </label>
        <div className="buttonRow">
          <button className="secondaryButton">
            <Clock3 />
            History
          </button>
          <button className="primaryButton">
            <CheckCircle2 />
            Approve
          </button>
        </div>
      </aside>
    </section>
  );
}

function GraphEdge({ source, target }: { source: OntologyNode; target: OntologyNode }) {
  const left = source.x;
  const top = source.y;
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);
  return (
    <span
      className="graphEdge"
      style={{
        left: `${left}%`,
        top: `${top}%`,
        width: `${length}%`,
        transform: `rotate(${angle}deg)`,
      }}
    />
  );
}

function AssetsView() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<"All" | Asset["type"]>("All");
  const filtered = assets.filter((asset) => {
    const matchesType = type === "All" || asset.type === type;
    const matchesQuery = asset.name.toLowerCase().includes(query.toLowerCase());
    return matchesType && matchesQuery;
  });

  return (
    <section className="contentPanel">
      <div className="panelHeader">
        <div>
          <p className="eyebrow">Asset library</p>
          <h2>Skills, tools, datasets, and agents</h2>
        </div>
        <button className="primaryButton">
          <Plus />
          New asset
        </button>
      </div>
      <div className="tableControls">
        <div className="searchBox wide">
          <Search />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search assets" />
        </div>
        <select value={type} onChange={(event) => setType(event.target.value as "All" | Asset["type"])}>
          <option>All</option>
          <option>Skill</option>
          <option>Tool</option>
          <option>Dataset</option>
          <option>Agent</option>
        </select>
      </div>
      <div className="assetGrid">
        {filtered.map((asset) => (
          <article key={asset.name} className="assetCard">
            <div className="assetIcon">
              {asset.type === "Skill" && <Sparkles />}
              {asset.type === "Tool" && <SlidersHorizontal />}
              {asset.type === "Dataset" && <Database />}
              {asset.type === "Agent" && <Bot />}
            </div>
            <h3>{asset.name}</h3>
            <p>{asset.type} · {asset.updated}</p>
            <span className={`statusPill ${asset.status.toLowerCase()}`}>{asset.status}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function AnalyticsView() {
  return (
    <section className="analyticsGrid">
      <StatCard icon={<Activity />} label="Runs today" value="128" delta="+14%" />
      <StatCard icon={<Zap />} label="Avg latency" value="1.8s" delta="-8%" />
      <StatCard icon={<ShieldCheck />} label="Validated edges" value="91%" delta="+5%" />
      <StatCard icon={<Boxes />} label="Assets reused" value="37" delta="+11%" />
      <div className="contentPanel chartPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Usage</p>
            <h2>Ontology workflow volume</h2>
          </div>
        </div>
        <div className="barChart">
          {[42, 58, 31, 74, 66, 91, 78].map((value, index) => (
            <span key={index} style={{ height: `${value}%` }}>
              <i>{value}</i>
            </span>
          ))}
        </div>
      </div>
      <div className="contentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Quality</p>
            <h2>Review queue</h2>
          </div>
        </div>
        {["关系置信度低", "字段命名冲突", "缺少渠道范围", "新增 L4 节点"].map((item, index) => (
          <div className="queueRow" key={item}>
            <span>{index + 1}</span>
            <p>{item}</p>
            <strong>{[8, 4, 3, 6][index]}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function ConfigView() {
  const [memory, setMemory] = useState(true);
  const [streaming, setStreaming] = useState(true);
  const [model, setModel] = useState("DeepSeek V3");
  return (
    <section className="contentPanel">
      <div className="panelHeader">
        <div>
          <p className="eyebrow">Configuration center</p>
          <h2>Runtime and workspace settings</h2>
        </div>
      </div>
      <div className="settingsGrid">
        <label className="field">
          Default model
          <select value={model} onChange={(event) => setModel(event.target.value)}>
            <option>DeepSeek V3</option>
            <option>Claude Sonnet</option>
            <option>GPT-5</option>
          </select>
        </label>
        <Toggle label="Workspace memory" checked={memory} onChange={setMemory} />
        <Toggle label="Streaming responses" checked={streaming} onChange={setStreaming} />
        <label className="field spanTwo">
          System instruction
          <textarea defaultValue="Prioritize accurate ontology extraction, explain uncertain edges, and keep all review notes traceable to the uploaded source." />
        </label>
      </div>
    </section>
  );
}

function DispatchView() {
  const tasks = [
    ["Daily ontology drift scan", "Running", "Every 6 hours"],
    ["Promotion taxonomy refresh", "Queued", "Tomorrow 09:00"],
    ["Low-confidence edge review", "Done", "Today 14:10"],
  ];
  return (
    <section className="contentPanel">
      <div className="panelHeader">
        <div>
          <p className="eyebrow">Dispatch center</p>
          <h2>Scheduled ontology work</h2>
        </div>
        <button className="primaryButton">
          <Play />
          Run task
        </button>
      </div>
      {tasks.map(([name, status, time]) => (
        <div className="taskRow" key={name}>
          <ClipboardList />
          <div>
            <h3>{name}</h3>
            <p>{time}</p>
          </div>
          <span className={`statusPill ${status.toLowerCase()}`}>{status}</span>
        </div>
      ))}
    </section>
  );
}

function MessagesView() {
  return (
    <section className="contentPanel">
      <div className="panelHeader">
        <div>
          <p className="eyebrow">Message center</p>
          <h2>Notifications</h2>
        </div>
        <Bell />
      </div>
      {[
        "8 graph edges need review before publish.",
        "The FMCG taxonomy import completed successfully.",
        "A new asset version is ready for approval.",
      ].map((message) => (
        <article className="notice" key={message}>
          <Bell />
          <p>{message}</p>
          <button className="secondaryButton">Open</button>
        </article>
      ))}
    </section>
  );
}

function HistoryView({
  setView,
}: {
  setView: React.Dispatch<React.SetStateAction<ViewId>>;
}) {
  return (
    <section className="contentPanel">
      <div className="panelHeader">
        <div>
          <p className="eyebrow">Thread history</p>
          <h2>Recent work</h2>
        </div>
      </div>
      {[
        "FMCG 渠道本体抽取",
        "赢家知识图谱编辑器验收",
        "促销关系置信度复核",
        "新品属性字段归一化",
      ].map((title, index) => (
        <button className="historyRow" key={title} onClick={() => setView(index === 1 ? "editor" : "chat")}>
          <MessageSquareText />
          <div>
            <h3>{title}</h3>
            <p>{index + 1} hour ago · {index + 3} messages</p>
          </div>
          <ChevronRight />
        </button>
      ))}
    </section>
  );
}

function AgentView() {
  return (
    <section className="splitPanel">
      <div className="contentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Agent workspace</p>
            <h2>小赢</h2>
          </div>
          <span className="statusPill ready">Ready</span>
        </div>
        <div className="agentHero">
          <Bot />
          <h3>Ontology specialist agent</h3>
          <p>Extracts taxonomy, validates graph edges, drafts review notes, and coordinates follow-up tasks.</p>
        </div>
      </div>
      <div className="contentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Tools</p>
            <h2>Enabled actions</h2>
          </div>
        </div>
        {["extract ontology", "merge duplicate nodes", "validate relation", "export artifact"].map((tool) => (
          <div className="queueRow" key={tool}>
            <Workflow />
            <p>{tool}</p>
            <CheckCircle2 />
          </div>
        ))}
      </div>
    </section>
  );
}

function HelpView() {
  return (
    <section className="contentPanel">
      <div className="panelHeader">
        <div>
          <p className="eyebrow">Help center</p>
          <h2>Prototype guide</h2>
        </div>
      </div>
      <div className="helpGrid">
        {[
          ["Start with chat", "Upload or describe source data, then ask WinBrain to extract ontology nodes."],
          ["Review the graph", "Open the graph editor, select nodes, inspect confidence, and approve relationships."],
          ["Manage assets", "Search and filter reusable skills, tools, datasets, and agents."],
        ].map(([title, text]) => (
          <article className="helpCard" key={title}>
            <CircleHelp />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function SettingsModal({
  theme,
  setTheme,
  onClose,
}: {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  onClose: () => void;
}) {
  return (
    <div className="modalScrim" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Settings</p>
            <h2>Workspace preferences</h2>
          </div>
          <button className="iconButton" onClick={onClose} title="Close">
            <X />
          </button>
        </div>
        <label className="field">
          Theme
          <select value={theme} onChange={(event) => setTheme(event.target.value as "light" | "dark")}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
        <Toggle label="Compact sidebar density" checked={true} onChange={() => undefined} />
        <Toggle label="Show review badges" checked={true} onChange={() => undefined} />
        <div className="buttonRow">
          <button className="secondaryButton" onClick={onClose}>Cancel</button>
          <button className="primaryButton" onClick={onClose}>Save</button>
        </div>
      </div>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="toggleRow">
      <span>{label}</span>
      <button
        type="button"
        className={`toggle ${checked ? "checked" : ""}`}
        onClick={() => onChange(!checked)}
        aria-pressed={checked}
      >
        <i />
      </button>
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  delta,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delta: string;
}) {
  return (
    <article className="statCard">
      <div className="assetIcon">{icon}</div>
      <p>{label}</p>
      <h2>{value}</h2>
      <span>{delta}</span>
    </article>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
