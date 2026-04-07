import { useState, useEffect } from "react";

const DATA = {
  meta: {
    name: "Priyanka",
    role: "Frontend Developer → Product Company",
    timeline: "45–60 days",
    availableHrs: "3–4 hrs/day (evenings)",
    startDate: "Now",
  },

  phases: [
    {
      id: "foundation",
      name: "Foundation",
      shortName: "Phase 1",
      weeks: "Wk 1–2",
      duration: "2 weeks",
      color: "#5A6FFF",
      goal: "Fix the floor. TypeScript, React depth, DSA habit started. Don't build yet.",
      outcomes: [
        "TypeScript added to 1 existing project",
        "Can explain React reconciliation, fiber, memoization",
        "20 DSA problems solved (Easy)",
        "Resume updated. 3 Tier-3 companies applied.",
      ],
      tasks: [
        { day: "Mon", block: "Eve", duration: 90, title: "React Internals: reconciliation, fiber, virtual DOM", type: "react", done: false },
        { day: "Mon", block: "Late", duration: 60, title: "Striver Sheet: Arrays — 3 problems in JS", type: "dsa", done: false },
        { day: "Tue", block: "Eve", duration: 90, title: "TypeScript: add strict types to OpenText project", type: "typescript", done: false },
        { day: "Tue", block: "Late", duration: 30, title: "Resume: rewrite 3 bullets with impact metrics", type: "apply", done: false },
        { day: "Wed", block: "Eve", duration: 90, title: "Custom Hooks: useFetch, useDebounce from scratch", type: "react", done: false },
        { day: "Wed", block: "Late", duration: 60, title: "Striver Sheet: Hashmaps — 3 problems", type: "dsa", done: false },
        { day: "Thu", block: "Eve", duration: 60, title: "Figma: copy a real product UI (CRED/Linear card)", type: "design", done: false },
        { day: "Thu", block: "Late", duration: 60, title: "Apply to 3 Tier-3 companies via Wellfound", type: "apply", done: false },
        { day: "Fri", block: "Eve", duration: 90, title: "React: useCallback/useMemo — when NOT to use them", type: "react", done: false },
        { day: "Fri", block: "Late", duration: 60, title: "DSA: Sliding Window — 2 problems", type: "dsa", done: false },
        { day: "Sat", block: "AM", duration: 120, title: "Project kickoff: scaffold Next.js + TS + Tailwind repo", type: "project", done: false },
        { day: "Sun", block: "AM", duration: 90, title: "Week review: what did you NOT understand? Fix it now.", type: "review", done: false },
      ],
    },
    {
      id: "build",
      name: "Build",
      shortName: "Phase 2",
      weeks: "Wk 3–5",
      duration: "3 weeks",
      color: "#00C49A",
      goal: "Ship the project Phase 1 (core dashboard). Be in interview conversations.",
      outcomes: [
        "Dashboard: auth, sidebar, 3 metric cards, 1 live chart live at Vercel URL",
        "NeetCode: 40 problems done (Easy + Medium)",
        "10 companies applied. 2–3 screening calls",
        "Custom hooks library: 5 hooks documented on GitHub",
      ],
      tasks: [
        { day: "Mon", block: "Eve", duration: 90, title: "Dashboard: build KPI card component (animated numbers)", type: "project", done: false },
        { day: "Mon", block: "Late", duration: 60, title: "Striver: Two Pointers — 3 problems", type: "dsa", done: false },
        { day: "Tue", block: "Eve", duration: 90, title: "Dashboard: Recharts line chart with real mock data", type: "project", done: false },
        { day: "Tue", block: "Late", duration: 30, title: "DM 5 people on LinkedIn at target companies", type: "apply", done: false },
        { day: "Wed", block: "Eve", duration: 90, title: "Dashboard: sidebar nav + protected routes in Next.js", type: "project", done: false },
        { day: "Wed", block: "Late", duration: 60, title: "React: implement react-window for a 1000-item list", type: "react", done: false },
        { day: "Thu", block: "Eve", duration: 60, title: "Figma: design your dashboard's empty states", type: "design", done: false },
        { day: "Thu", block: "Late", duration: 60, title: "Apply to 5 Tier-2 companies", type: "apply", done: false },
        { day: "Fri", block: "Eve", duration: 90, title: "Dashboard: dark mode system + CSS variables architecture", type: "project", done: false },
        { day: "Fri", block: "Late", duration: 60, title: "Striver: Stacks + Queues — 2 problems", type: "dsa", done: false },
        { day: "Sat", block: "AM", duration: 180, title: "Deploy dashboard to Vercel. Add to resume + portfolio.", type: "project", done: false },
        { day: "Sun", block: "AM", duration: 60, title: "Mock interview prep: write 3 STAR stories from OpenText", type: "interview", done: false },
      ],
    },
    {
      id: "advanced",
      name: "Advanced",
      shortName: "Phase 3",
      weeks: "Wk 6–8",
      duration: "3 weeks",
      color: "#FF8C42",
      goal: "Deepen project + sharpen interviews. Trees/BFS mastered. System design basics.",
      outcomes: [
        "Dashboard Phase 2: AI insight panel + data table + filters deployed",
        "NeetCode: 65 problems (trees, BFS added)",
        "1 frontend system design practiced (autocomplete, infinite scroll)",
        "First offer or late-stage interview in pipeline",
      ],
      tasks: [
        { day: "Mon", block: "Eve", duration: 90, title: "Dashboard: AI insight component (mock LLM response stream)", type: "project", done: false },
        { day: "Mon", block: "Late", duration: 60, title: "Striver: Trees — 3 problems", type: "dsa", done: false },
        { day: "Tue", block: "Eve", duration: 90, title: "Dashboard: filterable data table with sort + pagination", type: "project", done: false },
        { day: "Tue", block: "Late", duration: 30, title: "Research each interview company: product, stack, blog", type: "interview", done: false },
        { day: "Wed", block: "Eve", duration: 90, title: "System Design: design an autocomplete component end-to-end", type: "system", done: false },
        { day: "Wed", block: "Late", duration: 60, title: "Striver: BFS/DFS — 3 problems", type: "dsa", done: false },
        { day: "Thu", block: "Eve", duration: 60, title: "Performance: measure dashboard with Lighthouse. Fix 3 issues.", type: "react", done: false },
        { day: "Thu", block: "Late", duration: 60, title: "Apply to Tier-1 targets: Razorpay, Groww, CRED", type: "apply", done: false },
        { day: "Fri", block: "Eve", duration: 90, title: "Dashboard: export to CSV + date range picker feature", type: "project", done: false },
        { day: "Fri", block: "Late", duration: 60, title: "Striver: Binary Search — 2 problems", type: "dsa", done: false },
        { day: "Sat", block: "AM", duration: 180, title: "Mock interview on Pramp. Record yourself. Review.", type: "interview", done: false },
        { day: "Sun", block: "AM", duration: 90, title: "Polish portfolio: case study for dashboard project", type: "design", done: false },
      ],
    },
    {
      id: "interview",
      name: "Interview",
      shortName: "Phase 4",
      weeks: "Wk 9–10",
      duration: "2 weeks",
      color: "#E040FB",
      goal: "Convert pipeline to offers. DSA revision. Behavioral stories sharp.",
      outcomes: [
        "80+ DSA problems solved",
        "5 behavioral stories polished with specific outcomes",
        "Salary negotiation range researched on Levels.fyi",
        "Offer received and evaluated",
      ],
      tasks: [
        { day: "Mon", block: "Eve", duration: 60, title: "DSA revision: revisit weak topics. 1 Medium/day.", type: "dsa", done: false },
        { day: "Mon", block: "Late", duration: 60, title: "Behavioral: 'Tell me about a challenging UI bug you fixed'", type: "interview", done: false },
        { day: "Tue", block: "Eve", duration: 60, title: "System Design: design infinite scroll feed end-to-end", type: "system", done: false },
        { day: "Tue", block: "Late", duration: 30, title: "Follow up on all applications >7 days old via LinkedIn DM", type: "apply", done: false },
        { day: "Wed", block: "Eve", duration: 60, title: "React: practice whiteboarding a compound component pattern", type: "react", done: false },
        { day: "Wed", block: "Late", duration: 60, title: "Behavioral: 'How did you handle a disagreement on the team?'", type: "interview", done: false },
        { day: "Thu", block: "Eve", duration: 60, title: "Salary research: Levels.fyi, AmbitionBox, Glassdoor ranges", type: "apply", done: false },
        { day: "Thu", block: "Late", duration: 60, title: "DSA: 1 Hard problem. Understand the approach, don't brute.", type: "dsa", done: false },
        { day: "Fri", block: "Eve", duration: 90, title: "Mock interview #2: full round with a peer or Pramp", type: "interview", done: false },
        { day: "Sat", block: "AM", duration: 120, title: "Offer evaluation: comp structure, equity, growth, culture", type: "apply", done: false },
        { day: "Sun", block: "AM", duration: 60, title: "Negotiate. Even a 10% ask wins. Use data, not feelings.", type: "apply", done: false },
      ],
    },
  ],

  project: {
    name: "NovaSight",
    tagline: "AI SaaS Analytics Dashboard",
    stack: "Next.js 14 · TypeScript · Tailwind · Recharts · Zustand · Vercel",
    phases: [
      {
        phase: "P1 — Core Shell (Wk 1–2)",
        color: "#5A6FFF",
        features: [
          "Next.js App Router scaffold + TypeScript strict mode",
          "Auth with NextAuth (Google OAuth mock)",
          "Sidebar navigation + protected routes",
          "3 KPI metric cards (animated count-up)",
          "Static Recharts line chart with mock data",
          "Responsive layout + dark mode system via CSS variables",
        ],
      },
      {
        phase: "P2 — Live Features (Wk 3–5)",
        color: "#00C49A",
        features: [
          "Real-time chart: polling mock API every 30s with SWR",
          "Filterable data table (sort, search, pagination)",
          "Date range picker for time-series data",
          "useMetrics() custom hook — centralized data fetching",
          "Skeleton loading states + error boundaries",
          "Deploy to Vercel with env vars setup",
        ],
      },
      {
        phase: "P3 — AI & Polish (Wk 6–8)",
        color: "#FF8C42",
        features: [
          "AI insight panel: streamed mock LLM response (SSE simulation)",
          "Export to CSV feature with custom hook useExport()",
          "Lighthouse score ≥90: lazy loading, code splitting, image opt",
          "Storybook for 3 core components (MetricCard, DataTable, Chart)",
          "README + case study write-up for portfolio",
          "Performance monitoring via Web Vitals logging",
        ],
      },
    ],
    systemDesign: {
      dataFlow: [
        "SWR fetches → /api/metrics → mocked JSON → Zustand store → components",
        "AI panel: client fires POST → /api/insights → SSE stream → streamed text render",
        "Filters: local Zustand state → derived selector → filtered table row render",
        "Export: useExport hook reads Zustand → blob CSV → browser download trigger",
      ],
      components: [
        { name: "MetricCard", desc: "Animated count-up, trend arrow, delta %, tooltip" },
        { name: "TimeSeriesChart", desc: "Recharts LineChart, zoom, crosshair, legend" },
        { name: "DataTable", desc: "Virtual rows (react-window), sort, filter, paginate" },
        { name: "AIInsightPanel", desc: "Streaming text, skeleton, retry, copy button" },
        { name: "DateRangePicker", desc: "Custom hook + Headless UI calendar popover" },
      ],
      performance: [
        "Dynamic imports for chart libs (lazy load on route)",
        "react-window for tables >100 rows",
        "useMemo for derived filter computations",
        "SWR deduplication + stale-while-revalidate caching",
        "next/image for all assets, font preloading",
      ],
    },
  },

  skills: [
    {
      category: "React / Frontend",
      priority: "P0",
      color: "#5A6FFF",
      topics: ["Reconciliation & Fiber", "useMemo/useCallback — when NOT to", "Custom hooks patterns", "Error boundaries", "Code splitting + Suspense", "React.memo tradeoffs", "useReducer vs useState", "Concurrent features (React 18)"],
      practice: "Build it first. Explain it second. Write useFetch, useDebounce, useVirtualList from scratch. No copy-paste.",
    },
    {
      category: "TypeScript",
      priority: "P0",
      color: "#5A6FFF",
      topics: ["Strict mode", "Generics", "Utility types (Partial, Pick, Omit)", "Type narrowing", "Discriminated unions", "Module augmentation"],
      practice: "Add TS to your existing OpenText work mentally. Then apply strict mode to your project. Let errors teach you.",
    },
    {
      category: "DSA (Striver Sheet)",
      priority: "P0",
      color: "#FF4F5E",
      topics: ["Arrays + Hashmaps", "Two Pointers", "Sliding Window", "Stack + Queue", "Trees (BFS/DFS)", "Binary Search", "Linked Lists (basics)", "Dynamic Programming (skip for now)"],
      practice: "2 problems/day in JavaScript. Write time/space complexity for every solution. Revisit wrong ones the next day.",
    },
    {
      category: "System Design (Frontend)",
      priority: "P1",
      color: "#FF8C42",
      topics: ["Component architecture", "State management decisions", "Autocomplete design", "Infinite scroll", "Real-time data feeds", "Notification systems", "Design tokens + systems"],
      practice: "greatfrontend.com system design questions. Practice whiteboarding out loud. Explain to an imaginary interviewer.",
    },
    {
      category: "Design Sensibility",
      priority: "P1",
      color: "#00C49A",
      topics: ["Spacing + typography systems", "Color tokens + dark mode", "Empty & error states", "Micro-interactions", "Figma: copy real product UIs", "Accessibility basics (a11y)"],
      practice: "Spend 30 min/week copying a UI you admire in Figma. Then implement it in code. Close the design-to-code loop.",
    },
  ],

  dailySystem: {
    weekday: [
      { block: "7:00–8:00 AM", label: "Morning", activity: "SKIP prep. Go to work. Don't burn out before evening.", type: "off" },
      { block: "6:30–8:00 PM", label: "Primary block", activity: "Deep work: project build OR React internals. No distractions.", type: "deep" },
      { block: "8:00–9:00 PM", label: "Secondary block", activity: "DSA (Striver) OR apply to companies. Alternate daily.", type: "dsa" },
      { block: "9:00–9:30 PM", label: "Wind-down", activity: "LinkedIn: 1 connection DM, 1 post engagement, 1 job saved.", type: "apply" },
    ],
    weekend: [
      { block: "9:00 AM–12:00 PM", label: "Weekend morning", activity: "3-hour deep session: project sprint OR mock interview.", type: "deep" },
      { block: "2:00–3:00 PM", label: "Weekend afternoon", activity: "Review week. Fix what you didn't understand. No new topics.", type: "review" },
      { block: "Agency work", label: "Agency buffer", activity: "Keep agency to weekends only. Don't let it spill into weeknight prep.", type: "off" },
    ],
  },

  applicationStrategy: {
    platforms: [
      { name: "Wellfound", use: "Best for Series A–C startups" },
      { name: "YC Jobs", use: "YC-backed companies directly" },
      { name: "LinkedIn", use: "Set alerts. DM hiring managers." },
      { name: "Naukri", use: "Volume. Filter tight: product, React, 1–3yr" },
      { name: "Company pages", use: "Razorpay/Groww/CRED directly — skip aggregators" },
    ],
    volume: [
      { phase: "Wk 1–2", count: "3–5/day", focus: "Tier 3 warm-up. Get interview reps." },
      { phase: "Wk 3–5", count: "8–10/day", focus: "Tier 2. Apply within 48hrs of posting." },
      { phase: "Wk 6–8", count: "10–12/day", focus: "All tiers. Tier 1 unlocked." },
      { phase: "Wk 9–10", count: "5/day + follow-ups", focus: "Convert. Negotiate. Decide." },
    ],
  },

  rules: {
    dos: [
      "Apply from Day 1. Pipeline takes 4–6 weeks. Start now.",
      "Every task must produce something: code, applied job, problem solved.",
      "Agency work stays on weekends. Protect weeknight prep time.",
      "Ship imperfect > polish indefinitely. Deploy early, iterate.",
      "2 DSA problems per day. Consistency beats marathon sessions.",
      "Referrals first. One DM to a connection beats 10 cold applications.",
      "Track every application in Notion: company, role, date, status.",
    ],
    donts: [
      "Don't study theory without building. Watch = waste. Build = learn.",
      "Don't apply to FAANG or SDE-2 at Tier-1 before Week 6.",
      "Don't add new tech to your stack mid-project. Finish what you start.",
      "Don't prep in 10-minute chunks. Minimum 60 mins = one useful session.",
      "Don't skip the mock interview. Every round is a data point.",
      "Don't wait until the project is 'ready' to share. Deploy at 60%.",
    ],
  },
};

const TYPE_COLORS: {[key: string]: string} = {
  react: "#5A6FFF", dsa: "#FF4F5E", typescript: "#5A6FFF", design: "#00C49A",
  apply: "#FF8C42", project: "#00C49A", review: "#888", interview: "#E040FB", system: "#FF8C42",
};
const TYPE_BG: {[key: string]: string} = {
  react: "#5A6FFF22", dsa: "#FF4F5E22", typescript: "#5A6FFF22", design: "#00C49A22",
  apply: "#FF8C4222", project: "#00C49A22", review: "#88888822", interview: "#E040FB22", system: "#FF8C4222",
};

export default function App() {
  const [activePhase, setActivePhase] = useState("foundation");
  const [activeTab, setActiveTab] = useState("phases");
  const [checked, setChecked] = useState<{[key: string]: boolean}>(() => {
    const saved = localStorage.getItem("jobPrepChecked");
    return saved ? JSON.parse(saved) : {};
  });
  const [expandedSkill, setExpandedSkill] = useState<number | null>(null);
  const [projectTab, setProjectTab] = useState(0);

  // Save progress to localStorage whenever checked state changes
  useEffect(() => {
    localStorage.setItem("jobPrepChecked", JSON.stringify(checked));
  }, [checked]);

  // Add global styles
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Epilogue:wght@400;500;700;900&display=swap');
      *{box-sizing:border-box;margin:0;padding:0;}
      ::-webkit-scrollbar{width:3px;height:3px;}
      ::-webkit-scrollbar-track{background:transparent;}
      ::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:2px;}
      .nav-pill{transition:all .15s;cursor:pointer;border:none;font-family:'Epilogue',sans-serif;}
      .nav-pill:hover{opacity:.75;}
      .task-row{transition:background .15s;cursor:pointer;}
      .task-row:hover{background:#ffffff08 !important;}
      .phase-btn{transition:all .2s;cursor:pointer;border:none;font-family:'Epilogue',sans-serif;}
      .phase-btn:hover{opacity:.8;}
      .skill-card{transition:all .2s;cursor:pointer;}
      .skill-card:hover{transform:translateY(-1px);}
      .check-box{transition:all .15s;cursor:pointer;flex-shrink:0;}
      .check-box:hover{transform:scale(1.1);}
      @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
      .fade-up{animation:fadeUp .25s ease forwards;}
      @keyframes shimmer{0%,100%{opacity:.6}50%{opacity:1}}
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const currentPhase = DATA.phases.find((p: Phase) => p.id === activePhase) as Phase;
  const phaseTasks = currentPhase?.tasks || [];
  const totalTasks = DATA.phases.flatMap((p: Phase) => p.tasks).length;
  const doneTasks = Object.values(checked).filter(Boolean).length;
  const donePercent = Math.round((doneTasks / totalTasks) * 100);

  const bg = "#0D0D0D";
  const surface = "#141414";
  const border = "#1F1F1F";
  const text = "#E8E8E8";
  const muted = "#666";
  const fontMono = "'DM Mono', monospace";
  const fontSans = "'Epilogue', sans-serif";

  const tabs = [
    { id: "phases", label: "Phases & Tasks" },
    { id: "project", label: "Project Roadmap" },
    { id: "skills", label: "Skill System" },
    { id: "daily", label: "Daily System" },
    { id: "apply", label: "Apply Strategy" },
    { id: "rules", label: "Rules" },
  ];

  return (
    <div style={{ background: bg, minHeight: "100vh", fontFamily: fontSans, color: text }}>

      {/* Topbar */}
      <div style={{ borderBottom: `1px solid ${border}`, padding: "18px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontFamily: fontMono, fontSize: 10, color: muted, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>
              Job Prep OS · 45–60 day sprint
            </div>
            <div style={{ fontSize: "clamp(18px, 4vw, 26px)", fontWeight: 900, letterSpacing: "-0.02em", color: "#fff" }}>
              Frontend Career Switch <span style={{ color: "#5A6FFF" }}>Dashboard</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {[
              { v: `${donePercent}%`, l: "Complete", c: "#5A6FFF" },
              { v: doneTasks, l: "Tasks done", c: "#00C49A" },
              { v: "10wk", l: "Timeline", c: "#FF8C42" },
            ].map((s, i) => (
              <div key={i} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 10, padding: "10px 14px", textAlign: "center", minWidth: 68 }}>
                <div style={{ fontFamily: fontMono, fontSize: 18, fontWeight: 500, color: s.c }}>{s.v}</div>
                <div style={{ fontSize: 10, color: muted, marginTop: 2, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 2, background: border, maxWidth: "100%" }}>
        <div style={{ height: "100%", width: `${donePercent}%`, background: "linear-gradient(90deg, #5A6FFF, #00C49A)", transition: "width .6s ease" }} />
      </div>

      {/* Tab nav */}
      <div style={{ borderBottom: `1px solid ${border}`, padding: "0 24px", overflowX: "auto" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", gap: 0 }}>
          {tabs.map(t => (
            <button key={t.id} className="nav-pill" onClick={() => setActiveTab(t.id)} style={{
              background: "none", padding: "12px 16px", fontSize: 12, fontWeight: activeTab === t.id ? 700 : 400,
              color: activeTab === t.id ? "#fff" : muted,
              borderBottom: activeTab === t.id ? "2px solid #5A6FFF" : "2px solid transparent",
              whiteSpace: "nowrap", letterSpacing: "0.02em", cursor: "pointer",
            }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "24px 24px 60px" }}>

        {/* ── PHASES & TASKS ── */}
        {activeTab === "phases" && (
          <div className="fade-up">
            {/* Phase selector */}
            <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
              {DATA.phases.map(p => (
                <button key={p.id} className="phase-btn" onClick={() => setActivePhase(p.id)} style={{
                  background: activePhase === p.id ? p.color + "22" : surface,
                  border: `1px solid ${activePhase === p.id ? p.color + "80" : border}`,
                  borderRadius: 8, padding: "8px 16px", color: activePhase === p.id ? p.color : muted,
                  fontSize: 12, fontWeight: activePhase === p.id ? 700 : 400,
                }}>
                  {p.shortName} · {p.name}
                  <span style={{ fontFamily: fontMono, marginLeft: 8, fontSize: 10, opacity: 0.6 }}>{p.weeks}</span>
                </button>
              ))}
            </div>

            {/* Phase info strip */}
            <div style={{ background: currentPhase.color + "10", border: `1px solid ${currentPhase.color}30`, borderRadius: 12, padding: "16px 20px", marginBottom: 20 }}>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: currentPhase.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                {currentPhase.duration} · {currentPhase.weeks}
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 12, lineHeight: 1.5 }}>
                Goal: {currentPhase.goal}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 6 }}>
                {currentPhase.outcomes.map((o, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, fontSize: 12, color: "#aaa", lineHeight: 1.5 }}>
                    <span style={{ color: currentPhase.color, flexShrink: 0 }}>✓</span>{o}
                  </div>
                ))}
              </div>
            </div>

            {/* Task list */}
            <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, overflow: "hidden" }}>
              <div style={{ padding: "12px 20px", borderBottom: `1px solid ${border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: fontMono, fontSize: 11, color: muted, letterSpacing: "0.08em" }}>
                  DAILY TASKS · {phaseTasks.filter(t => checked[`${activePhase}-${t.title}`]).length}/{phaseTasks.length} DONE
                </span>
                <span style={{ fontFamily: fontMono, fontSize: 10, color: muted }}>Day · Block · Duration · Task</span>
              </div>
              {phaseTasks.map((task, i) => {
                const key = `${activePhase}-${task.title}`;
                const isDone = checked[key];
                return (
                  <div key={i} className="task-row" onClick={() => setChecked(p => ({ ...p, [key]: !p[key] }))}
                    style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "13px 20px", borderBottom: i < phaseTasks.length - 1 ? `1px solid ${border}` : "none", background: isDone ? "#ffffff04" : "transparent" }}>
                    <div className="check-box" style={{ width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${isDone ? currentPhase.color : "#333"}`, background: isDone ? currentPhase.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
                      {isDone && <span style={{ fontSize: 9, color: "#000", fontWeight: 900 }}>✓</span>}
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", minWidth: 120 }}>
                      <span style={{ fontFamily: fontMono, fontSize: 10, color: muted, minWidth: 28 }}>{task.day}</span>
                      <span style={{ fontFamily: fontMono, fontSize: 10, color: "#555", minWidth: 30 }}>{task.block}</span>
                      <span style={{ fontFamily: fontMono, fontSize: 10, color: "#444", minWidth: 36 }}>{task.duration}m</span>
                    </div>
                    <span style={{ fontSize: 13, color: isDone ? "#555" : "#ddd", textDecoration: isDone ? "line-through" : "none", flex: 1, lineHeight: 1.5 }}>
                      {task.title}
                    </span>
                    <span style={{ fontSize: 9, padding: "3px 8px", borderRadius: 4, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", background: TYPE_BG[task.type] || "#88888820", color: TYPE_COLORS[task.type] || "#888", flexShrink: 0 }}>
                      {task.type}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── PROJECT ROADMAP ── */}
        {activeTab === "project" && (
          <div className="fade-up">
            {/* Project header */}
            <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, padding: "20px 24px", marginBottom: 20 }}>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: "#5A6FFF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Project</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", letterSpacing: "-0.02em", marginBottom: 4 }}>{DATA.project.name}</div>
              <div style={{ fontSize: 13, color: muted, marginBottom: 12 }}>{DATA.project.tagline}</div>
              <div style={{ fontFamily: fontMono, fontSize: 11, color: "#5A6FFF", background: "#5A6FFF15", padding: "6px 12px", borderRadius: 6, display: "inline-block" }}>
                {DATA.project.stack}
              </div>
            </div>

            {/* Phase tabs */}
            <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
              {DATA.project.phases.map((p, i) => (
                <button key={i} className="phase-btn" onClick={() => setProjectTab(i)} style={{
                  background: projectTab === i ? p.color + "20" : surface,
                  border: `1px solid ${projectTab === i ? p.color + "60" : border}`,
                  borderRadius: 8, padding: "7px 14px", fontSize: 12, fontWeight: projectTab === i ? 700 : 400,
                  color: projectTab === i ? p.color : muted,
                }}>
                  {p.phase}
                </button>
              ))}
            </div>

            {/* Phase features */}
            <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, overflow: "hidden", marginBottom: 20 }}>
              <div style={{ padding: "12px 20px", borderBottom: `1px solid ${border}` }}>
                <span style={{ fontFamily: fontMono, fontSize: 10, color: DATA.project.phases[projectTab].color, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  FEATURES TO BUILD
                </span>
              </div>
              {DATA.project.phases[projectTab].features.map((f, i) => (
                <div key={i} style={{ display: "flex", gap: 12, padding: "13px 20px", borderBottom: i < DATA.project.phases[projectTab].features.length - 1 ? `1px solid ${border}` : "none" }}>
                  <span style={{ color: DATA.project.phases[projectTab].color, fontFamily: fontMono, fontSize: 12, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</span>
                  <span style={{ fontSize: 13, color: "#ddd", lineHeight: 1.5 }}>{f}</span>
                </div>
              ))}
            </div>

            {/* System design */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {[
                { title: "Data Flow", icon: "→", color: "#5A6FFF", items: DATA.project.systemDesign.dataFlow },
                { title: "Core Components", icon: "⬡", color: "#00C49A", items: DATA.project.systemDesign.components.map(c => `${c.name}: ${c.desc}`) },
                { title: "Performance Plan", icon: "⚡", color: "#FF8C42", items: DATA.project.systemDesign.performance },
              ].map((section, si) => (
                <div key={si} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, overflow: "hidden" }}>
                  <div style={{ padding: "12px 16px", borderBottom: `1px solid ${border}` }}>
                    <span style={{ fontFamily: fontMono, fontSize: 10, color: section.color, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                      {section.title}
                    </span>
                  </div>
                  {section.items.map((item, i) => (
                    <div key={i} style={{ padding: "10px 16px", borderBottom: i < section.items.length - 1 ? `1px solid ${border}` : "none", fontSize: 12, color: "#aaa", lineHeight: 1.6 }}>
                      <span style={{ color: section.color, marginRight: 8, fontFamily: fontMono }}>{section.icon}</span>
                      {item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── SKILLS ── */}
        {activeTab === "skills" && (
          <div className="fade-up">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {DATA.skills.map((skill, si) => {
                const open = expandedSkill === si;
                return (
                  <div key={si} className="skill-card" onClick={() => setExpandedSkill(open ? null : si)}
                    style={{ background: surface, border: `1px solid ${open ? skill.color + "50" : border}`, borderRadius: 12, overflow: "hidden" }}>
                    <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 4, height: 32, borderRadius: 2, background: skill.color, flexShrink: 0 }} />
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                            <span style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>{skill.category}</span>
                            <span style={{ fontFamily: fontMono, fontSize: 9, padding: "3px 8px", borderRadius: 4, fontWeight: 700, background: skill.color + "20", color: skill.color, border: `1px solid ${skill.color}30`, letterSpacing: "0.08em" }}>
                              {skill.priority}
                            </span>
                          </div>
                          <div style={{ fontSize: 12, color: muted }}>{skill.topics.slice(0, 3).join(" · ")} {skill.topics.length > 3 ? `+ ${skill.topics.length - 3} more` : ""}</div>
                        </div>
                      </div>
                      <span style={{ color: muted, fontFamily: fontMono, fontSize: 12 }}>{open ? "↑" : "↓"}</span>
                    </div>
                    {open && (
                      <div style={{ padding: "0 20px 20px", borderTop: `1px solid ${border}` }}>
                        <div style={{ paddingTop: 16, display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                          {skill.topics.map((t, ti) => (
                            <span key={ti} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 6, background: skill.color + "15", color: skill.color, border: `1px solid ${skill.color}25`, fontFamily: fontMono }}>
                              {t}
                            </span>
                          ))}
                        </div>
                        <div style={{ background: "#0D0D0D", border: `1px solid ${border}`, borderRadius: 8, padding: "12px 16px" }}>
                          <div style={{ fontFamily: fontMono, fontSize: 10, color: muted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>How to practice</div>
                          <div style={{ fontSize: 13, color: "#bbb", lineHeight: 1.7 }}>{skill.practice}</div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── DAILY SYSTEM ── */}
        {activeTab === "daily" && (
          <div className="fade-up">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              {[
                { title: "Weekday", subtitle: "Mon–Fri · 3–4 hrs", blocks: DATA.dailySystem.weekday, color: "#5A6FFF" },
                { title: "Weekend", subtitle: "Sat–Sun · ~4 hrs", blocks: DATA.dailySystem.weekend, color: "#00C49A" },
              ].map((day, di) => (
                <div key={di} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, overflow: "hidden" }}>
                  <div style={{ padding: "14px 18px", borderBottom: `1px solid ${border}` }}>
                    <div style={{ fontFamily: fontMono, fontSize: 10, color: day.color, letterSpacing: "0.1em", textTransform: "uppercase" }}>{day.title}</div>
                    <div style={{ fontSize: 12, color: muted, marginTop: 2 }}>{day.subtitle}</div>
                  </div>
                  {day.blocks.map((b, bi) => (
                    <div key={bi} style={{ padding: "13px 18px", borderBottom: bi < day.blocks.length - 1 ? `1px solid ${border}` : "none" }}>
                      <div style={{ fontFamily: fontMono, fontSize: 10, color: muted, marginBottom: 5 }}>{b.block}</div>
                      <div style={{ fontFamily: fontMono, fontSize: 11, color: day.color, marginBottom: 4 }}>{b.label}</div>
                      <div style={{ fontSize: 12, color: "#aaa", lineHeight: 1.6 }}>{b.activity}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Rule of thumb */}
            <div style={{ background: "#5A6FFF10", border: "1px solid #5A6FFF30", borderRadius: 12, padding: "16px 20px" }}>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: "#5A6FFF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>Time math</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10 }}>
                {[
                  { label: "Weekday total", value: "~3.5 hrs/day" },
                  { label: "Weekend total", value: "~4 hrs/day" },
                  { label: "Weekly total", value: "~25.5 hrs" },
                  { label: "10-week total", value: "~255 hrs invested" },
                ].map((m, i) => (
                  <div key={i} style={{ background: "#0D0D0D", border: `1px solid ${border}`, borderRadius: 8, padding: "12px 14px" }}>
                    <div style={{ fontFamily: fontMono, fontSize: 18, fontWeight: 500, color: "#5A6FFF" }}>{m.value}</div>
                    <div style={{ fontSize: 11, color: muted, marginTop: 3 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── APPLY STRATEGY ── */}
        {activeTab === "apply" && (
          <div className="fade-up">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              {/* Platforms */}
              <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, overflow: "hidden" }}>
                <div style={{ padding: "14px 18px", borderBottom: `1px solid ${border}` }}>
                  <span style={{ fontFamily: fontMono, fontSize: 10, color: "#FF8C42", letterSpacing: "0.1em", textTransform: "uppercase" }}>Where to apply</span>
                </div>
                {DATA.applicationStrategy.platforms.map((p, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, padding: "12px 18px", borderBottom: i < DATA.applicationStrategy.platforms.length - 1 ? `1px solid ${border}` : "none" }}>
                    <span style={{ fontFamily: fontMono, fontSize: 12, color: "#FF8C42", minWidth: 80 }}>{p.name}</span>
                    <span style={{ fontSize: 12, color: "#aaa" }}>{p.use}</span>
                  </div>
                ))}
              </div>

              {/* Volume plan */}
              <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, overflow: "hidden" }}>
                <div style={{ padding: "14px 18px", borderBottom: `1px solid ${border}` }}>
                  <span style={{ fontFamily: fontMono, fontSize: 10, color: "#00C49A", letterSpacing: "0.1em", textTransform: "uppercase" }}>Application volume</span>
                </div>
                {DATA.applicationStrategy.volume.map((v, i) => (
                  <div key={i} style={{ padding: "12px 18px", borderBottom: i < DATA.applicationStrategy.volume.length - 1 ? `1px solid ${border}` : "none" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                      <span style={{ fontFamily: fontMono, fontSize: 11, color: "#00C49A" }}>{v.phase}</span>
                      <span style={{ fontFamily: fontMono, fontSize: 13, fontWeight: 500, color: "#fff" }}>{v.count}</span>
                    </div>
                    <div style={{ fontSize: 12, color: muted }}>{v.focus}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Referral system */}
            <div style={{ background: "#E040FB10", border: "1px solid #E040FB30", borderRadius: 12, padding: "18px 20px" }}>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: "#E040FB", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Referral system</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
                {[
                  { step: "01", text: "Search '[company] frontend engineer' on LinkedIn. Filter: 2nd-degree connections." },
                  { step: "02", text: "DM template: 'Hi [Name], I'm a React engineer targeting [Company]. Would you be open to a referral or 10-min chat? Sharing my portfolio below.'" },
                  { step: "03", text: "Ex-OpenText colleagues at product companies = warmest leads. They know your work quality. Ask specifically." },
                  { step: "04", text: "One referral skips 1–2 screening rounds. Prioritize referrals over cold applications at every Tier-1 company." },
                ].map((r, i) => (
                  <div key={i} style={{ background: "#0D0D0D", border: `1px solid #E040FB20`, borderRadius: 8, padding: "12px 14px" }}>
                    <div style={{ fontFamily: fontMono, fontSize: 22, fontWeight: 500, color: "#E040FB30", marginBottom: 6 }}>{r.step}</div>
                    <div style={{ fontSize: 12, color: "#bbb", lineHeight: 1.65 }}>{r.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── RULES ── */}
        {activeTab === "rules" && (
          <div className="fade-up">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {/* DOs */}
              <div style={{ background: "#00C49A08", border: "1px solid #00C49A30", borderRadius: 12, overflow: "hidden" }}>
                <div style={{ padding: "14px 18px", borderBottom: "1px solid #00C49A20" }}>
                  <span style={{ fontFamily: fontMono, fontSize: 10, color: "#00C49A", letterSpacing: "0.1em", textTransform: "uppercase" }}>Do these</span>
                </div>
                {DATA.rules.dos.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, padding: "13px 18px", borderBottom: i < DATA.rules.dos.length - 1 ? "1px solid #00C49A15" : "none" }}>
                    <span style={{ color: "#00C49A", fontFamily: fontMono, fontSize: 12, flexShrink: 0, marginTop: 1 }}>+</span>
                    <span style={{ fontSize: 13, color: "#ccc", lineHeight: 1.6 }}>{r}</span>
                  </div>
                ))}
              </div>

              {/* DON'Ts */}
              <div style={{ background: "#FF4F5E08", border: "1px solid #FF4F5E30", borderRadius: 12, overflow: "hidden" }}>
                <div style={{ padding: "14px 18px", borderBottom: "1px solid #FF4F5E20" }}>
                  <span style={{ fontFamily: fontMono, fontSize: 10, color: "#FF4F5E", letterSpacing: "0.1em", textTransform: "uppercase" }}>Don't do these</span>
                </div>
                {DATA.rules.donts.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, padding: "13px 18px", borderBottom: i < DATA.rules.donts.length - 1 ? "1px solid #FF4F5E15" : "none" }}>
                    <span style={{ color: "#FF4F5E", fontFamily: fontMono, fontSize: 12, flexShrink: 0, marginTop: 1 }}>✕</span>
                    <span style={{ fontSize: 13, color: "#ccc", lineHeight: 1.6 }}>{r}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mindset card */}
            <div style={{ marginTop: 20, background: surface, border: `1px solid ${border}`, borderRadius: 12, padding: "18px 22px" }}>
              <div style={{ fontFamily: fontMono, fontSize: 10, color: muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>The only metric that matters</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
                {[
                  { q: "Did I build something today?", label: "Build" },
                  { q: "Did I apply to at least 1 company?", label: "Apply" },
                  { q: "Did I solve at least 1 DSA problem?", label: "DSA" },
                  { q: "Did I protect my prep time from agency?", label: "Focus" },
                ].map((m, i) => (
                  <div key={i} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 8, padding: "14px 16px" }}>
                    <div style={{ fontFamily: fontMono, fontSize: 11, color: ["#5A6FFF", "#00C49A", "#FF4F5E", "#FF8C42"][i], marginBottom: 6, letterSpacing: "0.06em" }}>{m.label}</div>
                    <div style={{ fontSize: 12, color: "#bbb", lineHeight: 1.6 }}>{m.q}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

interface Phase {
  id: string;
  name: string;
  shortName: string;
  weeks: string;
  duration: string;
  color: string;
  goal: string;
  outcomes: string[];
  tasks: TaskType[];
}

interface TaskType {
  day: string;
  block: string;
  duration: number;
  title: string;
  type: string;
  done: boolean;
}
