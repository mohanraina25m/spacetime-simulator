import { useState, useEffect, useRef, useCallback } from "react";

// ─── FONTS & GLOBAL STYLES ────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Exo+2:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Share+Tech+Mono&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    
    :root {
      --void: #010408;
      --deep: #040d1a;
      --cosmos: #071428;
      --nebula: #0a1f3d;
      --star: #e8f4fd;
      --plasma: #00d4ff;
      --plasma-dim: #0099bb;
      --aurora: #7c3aed;
      --aurora-bright: #a855f7;
      --nova: #f59e0b;
      --nova-bright: #fcd34d;
      --danger: #ef4444;
      --danger-dim: #7f1d1d;
      --success: #10b981;
      --success-dim: #065f46;
      --warn: #f59e0b;
      --muted: #4a6fa5;
      --grid: rgba(0, 212, 255, 0.06);
      --glow-plasma: 0 0 20px rgba(0, 212, 255, 0.4), 0 0 60px rgba(0, 212, 255, 0.15);
      --glow-aurora: 0 0 20px rgba(168, 85, 247, 0.4), 0 0 60px rgba(168, 85, 247, 0.15);
      --glow-nova: 0 0 20px rgba(245, 158, 11, 0.4);
    }

    html, body { 
      background: var(--void); 
      color: var(--star); 
      font-family: 'Exo 2', sans-serif;
      min-height: 100vh;
      overflow-x: hidden;
    }

    #root { min-height: 100vh; }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--deep); }
    ::-webkit-scrollbar-thumb { background: var(--plasma-dim); border-radius: 3px; }

    @keyframes starfield {
      0% { transform: translateY(0); }
      100% { transform: translateY(-600px); }
    }
    @keyframes pulse-plasma {
      0%, 100% { box-shadow: var(--glow-plasma); }
      50% { box-shadow: 0 0 40px rgba(0,212,255,0.6), 0 0 100px rgba(0,212,255,0.2); }
    }
    @keyframes pulse-aurora {
      0%, 100% { box-shadow: var(--glow-aurora); }
      50% { box-shadow: 0 0 40px rgba(168,85,247,0.6), 0 0 100px rgba(168,85,247,0.2); }
    }
    @keyframes scan-line {
      0% { top: -2px; }
      100% { top: 100%; }
    }
    @keyframes flicker {
      0%,100% { opacity: 1; }
      92% { opacity: 1; }
      93% { opacity: 0.4; }
      94% { opacity: 1; }
      96% { opacity: 0.7; }
      97% { opacity: 1; }
    }
    @keyframes float {
      0%,100% { transform: translateY(0px); }
      50% { transform: translateY(-8px); }
    }
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes dash-orbit {
      from { stroke-dashoffset: 400; }
      to { stroke-dashoffset: 0; }
    }
    @keyframes slide-in-up {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slide-in-right {
      from { opacity: 0; transform: translateX(30px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes badge-pop {
      0% { transform: scale(0) rotate(-10deg); opacity: 0; }
      70% { transform: scale(1.15) rotate(3deg); }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    @keyframes number-roll {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes orbit-ring {
      from { transform: rotate(0deg) translateX(60px) rotate(0deg); }
      to { transform: rotate(360deg) translateX(60px) rotate(-360deg); }
    }
    @keyframes explosion {
      0% { transform: scale(0); opacity: 1; }
      100% { transform: scale(3); opacity: 0; }
    }
    @keyframes typewriter {
      from { width: 0; }
      to { width: 100%; }
    }

    .orbitron { font-family: 'Orbitron', monospace; }
    .mono { font-family: 'Share Tech Mono', monospace; }

    .btn {
      font-family: 'Orbitron', monospace;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      border: none;
      cursor: pointer;
      transition: all 0.2s;
      position: relative;
      overflow: hidden;
    }
    .btn::after {
      content: '';
      position: absolute;
      inset: 0;
      background: rgba(255,255,255,0.08);
      opacity: 0;
      transition: opacity 0.2s;
    }
    .btn:hover::after { opacity: 1; }
    .btn:active { transform: scale(0.97); }

    .btn-plasma {
      background: linear-gradient(135deg, #0066aa, #0099cc);
      color: white;
      box-shadow: 0 0 15px rgba(0,212,255,0.3);
    }
    .btn-plasma:hover { box-shadow: 0 0 25px rgba(0,212,255,0.5); }

    .btn-aurora {
      background: linear-gradient(135deg, #5b21b6, #7c3aed);
      color: white;
      box-shadow: 0 0 15px rgba(124,58,237,0.3);
    }
    .btn-nova {
      background: linear-gradient(135deg, #92400e, #d97706);
      color: white;
      box-shadow: 0 0 15px rgba(245,158,11,0.3);
    }
    .btn-success {
      background: linear-gradient(135deg, #065f46, #059669);
      color: white;
    }
    .btn-danger {
      background: linear-gradient(135deg, #7f1d1d, #dc2626);
      color: white;
    }
    .btn-ghost {
      background: transparent;
      color: var(--plasma);
      border: 1px solid rgba(0,212,255,0.3);
    }
    .btn-ghost:hover { border-color: var(--plasma); background: rgba(0,212,255,0.08); }

    .panel {
      background: linear-gradient(145deg, rgba(7,20,40,0.95), rgba(4,13,26,0.98));
      border: 1px solid rgba(0,212,255,0.15);
      border-radius: 12px;
      position: relative;
      overflow: hidden;
    }
    .panel::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(0,212,255,0.6), transparent);
    }

    .panel-aurora {
      border-color: rgba(124,58,237,0.25);
    }
    .panel-aurora::before {
      background: linear-gradient(90deg, transparent, rgba(168,85,247,0.6), transparent);
    }

    .panel-nova {
      border-color: rgba(245,158,11,0.25);
    }
    .panel-nova::before {
      background: linear-gradient(90deg, transparent, rgba(245,158,11,0.6), transparent);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 10px;
      border-radius: 20px;
      font-size: 10px;
      font-weight: 600;
      font-family: 'Orbitron', monospace;
      letter-spacing: 0.1em;
    }
    .badge-plasma { background: rgba(0,212,255,0.12); color: var(--plasma); border: 1px solid rgba(0,212,255,0.25); }
    .badge-aurora { background: rgba(168,85,247,0.12); color: var(--aurora-bright); border: 1px solid rgba(168,85,247,0.25); }
    .badge-nova { background: rgba(245,158,11,0.12); color: var(--nova); border: 1px solid rgba(245,158,11,0.25); }
    .badge-success { background: rgba(16,185,129,0.12); color: var(--success); border: 1px solid rgba(16,185,129,0.25); }
    .badge-danger { background: rgba(239,68,68,0.12); color: var(--danger); border: 1px solid rgba(239,68,68,0.25); }
    .badge-muted { background: rgba(74,111,165,0.12); color: var(--muted); border: 1px solid rgba(74,111,165,0.25); }

    .slider-track {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 6px;
      border-radius: 3px;
      background: rgba(0,212,255,0.15);
      outline: none;
      cursor: pointer;
    }
    .slider-track::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--plasma);
      box-shadow: 0 0 10px rgba(0,212,255,0.5);
      cursor: pointer;
      transition: box-shadow 0.2s;
    }
    .slider-track:hover::-webkit-slider-thumb {
      box-shadow: 0 0 20px rgba(0,212,255,0.8);
    }
    .slider-aurora::-webkit-slider-thumb {
      background: var(--aurora-bright);
      box-shadow: 0 0 10px rgba(168,85,247,0.5);
    }
    .slider-nova::-webkit-slider-thumb {
      background: var(--nova);
      box-shadow: 0 0 10px rgba(245,158,11,0.5);
    }

    .kpi-bar {
      height: 6px;
      border-radius: 3px;
      background: rgba(255,255,255,0.06);
      overflow: hidden;
      position: relative;
    }
    .kpi-fill {
      height: 100%;
      border-radius: 3px;
      transition: width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .tab-active {
      color: var(--plasma);
      border-bottom: 2px solid var(--plasma);
    }
    .tab-inactive {
      color: var(--muted);
      border-bottom: 2px solid transparent;
    }
    .tab-inactive:hover { color: var(--star); }

    .mission-card {
      transition: all 0.2s;
      cursor: pointer;
    }
    .mission-card:hover {
      transform: translateY(-2px);
      border-color: rgba(0,212,255,0.4) !important;
    }
    .mission-card.selected {
      border-color: var(--plasma) !important;
      box-shadow: 0 0 20px rgba(0,212,255,0.2);
    }

    .glow-text-plasma {
      color: var(--plasma);
      text-shadow: 0 0 20px rgba(0,212,255,0.6);
    }
    .glow-text-aurora {
      color: var(--aurora-bright);
      text-shadow: 0 0 20px rgba(168,85,247,0.6);
    }
    .glow-text-nova {
      color: var(--nova-bright);
      text-shadow: 0 0 20px rgba(245,158,11,0.6);
    }

    .stars-bg {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }

    .toast {
      animation: slide-in-right 0.3s ease;
    }

    .section-anim {
      animation: slide-in-up 0.4s ease;
    }

    .number-anim {
      animation: number-roll 0.3s ease;
    }

    select {
      background: rgba(7,20,40,0.9);
      border: 1px solid rgba(0,212,255,0.2);
      color: var(--star);
      border-radius: 6px;
      padding: 6px 10px;
      font-family: 'Exo 2', sans-serif;
      font-size: 13px;
      cursor: pointer;
      outline: none;
    }
    select:focus { border-color: var(--plasma); }

    .progress-ring {
      transform: rotate(-90deg);
    }
    .progress-ring-fill {
      transition: stroke-dashoffset 0.8s cubic-bezier(0.34,1.56,0.64,1);
    }

    .consequence-flash {
      animation: explosion 0.6s ease forwards;
    }

    .grid-bg {
      background-image: 
        linear-gradient(var(--grid) 1px, transparent 1px),
        linear-gradient(90deg, var(--grid) 1px, transparent 1px);
      background-size: 40px 40px;
    }

    .shimmer-text {
      background: linear-gradient(90deg, var(--plasma) 0%, var(--aurora-bright) 25%, var(--nova-bright) 50%, var(--plasma) 75%, var(--aurora-bright) 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 4s linear infinite;
    }

    .tooltip {
      position: relative;
    }
    .tooltip::after {
      content: attr(data-tip);
      position: absolute;
      bottom: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%);
      background: rgba(4,13,26,0.98);
      border: 1px solid rgba(0,212,255,0.3);
      color: var(--star);
      font-size: 11px;
      font-family: 'Exo 2', sans-serif;
      white-space: nowrap;
      padding: 6px 10px;
      border-radius: 6px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.15s;
      z-index: 1000;
    }
    .tooltip:hover::after { opacity: 1; }
  `}</style>
);

// ─── STAR FIELD BACKGROUND ────────────────────────────────────────────────────
const StarField = () => {
  const stars = Array.from({ length: 180 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 200,
    size: Math.random() * 2.5 + 0.5,
    opacity: Math.random() * 0.6 + 0.1,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 5,
  }));
  return (
    <div className="stars-bg">
      <svg width="100%" height="200%" style={{ position: 'absolute', top: 0 }}>
        {stars.map(s => (
          <circle
            key={s.id}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.size}
            fill="white"
            opacity={s.opacity}
            style={{
              animation: `flicker ${s.duration}s ${s.delay}s ease-in-out infinite`
            }}
          />
        ))}
      </svg>
      {/* Nebula clouds */}
      <div style={{
        position: 'absolute', top: '10%', left: '-20%', width: '60%', height: '60%',
        background: 'radial-gradient(ellipse, rgba(124,58,237,0.04) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', top: '40%', right: '-10%', width: '50%', height: '50%',
        background: 'radial-gradient(ellipse, rgba(0,212,255,0.03) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
    </div>
  );
};

// ─── PROGRESS RING ────────────────────────────────────────────────────────────
const ProgressRing = ({ value, size = 80, strokeWidth = 6, color = '#00d4ff', label, sublabel }) => {
  const r = (size - strokeWidth * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} className="progress-ring">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
        <circle
          cx={size/2} cy={size/2} r={r} fill="none"
          stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="progress-ring-fill"
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center' }}>
        <div className="orbitron" style={{ fontSize: 14, fontWeight: 700, color }}>{Math.round(value)}%</div>
        {sublabel && <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', fontFamily: "'Exo 2'" }}>{sublabel}</div>}
      </div>
    </div>
  );
};

// ─── KPI BAR ──────────────────────────────────────────────────────────────────
const KpiBar = ({ label, value, max = 100, color = '#00d4ff', icon, delta }) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const deltaColor = delta > 0 ? '#10b981' : delta < 0 ? '#ef4444' : 'rgba(255,255,255,0.3)';
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {icon && <span style={{ fontSize: 14 }}>{icon}</span>}
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontFamily: "'Exo 2'" }}>{label}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {delta !== undefined && delta !== 0 && (
            <span style={{ fontSize: 10, color: deltaColor, fontFamily: "'Share Tech Mono'" }}>
              {delta > 0 ? '+' : ''}{delta}%
            </span>
          )}
          <span className="mono" style={{ fontSize: 13, color, fontWeight: 700 }}>
            {typeof value === 'number' && max === 100 ? `${Math.round(value)}%` : value}
          </span>
        </div>
      </div>
      <div className="kpi-bar">
        <div className="kpi-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 8px ${color}66` }} />
      </div>
    </div>
  );
};

// ─── TOAST NOTIFICATION ───────────────────────────────────────────────────────
const Toast = ({ toasts }) => (
  <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 340 }}>
    {toasts.map(t => (
      <div key={t.id} className="toast panel" style={{
        padding: '12px 16px',
        display: 'flex', alignItems: 'flex-start', gap: 10,
        borderColor: t.type === 'danger' ? 'rgba(239,68,68,0.4)' : t.type === 'success' ? 'rgba(16,185,129,0.4)' : t.type === 'warn' ? 'rgba(245,158,11,0.4)' : 'rgba(0,212,255,0.3)',
      }}>
        <span style={{ fontSize: 18, flexShrink: 0 }}>{t.type === 'danger' ? '⚠️' : t.type === 'success' ? '✅' : t.type === 'warn' ? '🔔' : 'ℹ️'}</span>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: t.type === 'danger' ? '#ef4444' : t.type === 'success' ? '#10b981' : t.type === 'warn' ? '#f59e0b' : '#00d4ff', fontFamily: "'Orbitron'" }}>{t.title}</div>
          <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.7)', marginTop: 2, lineHeight: 1.4 }}>{t.msg}</div>
        </div>
      </div>
    ))}
  </div>
);

// ─── SIMULATION DATA ──────────────────────────────────────────────────────────
const MISSION_TYPES = {
  CS: { name: 'Commercial Satellite', short: 'CS', color: '#00d4ff', icon: '🛰️', desc: 'High volume, tight schedule windows. Steep delay penalties.' },
  GR: { name: 'Government Research', short: 'GR', color: '#a855f7', icon: '🔬', desc: 'Max reliability required. Safety audits. High margin but high stakes.' },
  DS: { name: 'Deep-Space Cargo', short: 'DS', color: '#f59e0b', icon: '🚀', desc: 'Custom BOM. Long lead times. High engineering content. Cannot be rushed.' },
};

const ROUNDS_DATA = [
  {
    id: 0,
    name: "Mission Briefing",
    phase: "BRIEFING",
    subtitle: "Assess the situation before deployment",
    scenario: "Welcome, Director. SpaceTime Aerospace has secured three mission contracts. You have 20 qualified engineers (3 more complete training in Round 3), two launch pads (Pad A: 60%, Pad B: 30% utilization), and a monthly budget of $18M. Your decisions this month will echo for 8 months.",
    events: [
      "📋 Company status assessed and recorded",
      "🔭 Demand pipeline reviewed",
      "⚠️ NOTE: DS-301 has an 8-week Propulsion Module lead time — order must be placed by Round 1 for on-time launch in Round 4-5",
    ],
    decisions: null,
    missions: ['CS-101', 'CS-102'],
    activeMissions: [],
  },
  {
    id: 1,
    name: "The Invisible Fork",
    phase: "EARLY",
    subtitle: "MRP decisions with invisible consequences",
    scenario: "CS-101 and CS-102 launch windows are confirmed. A minor supply disruption delays Structural Airframe delivery by 1 week. One engineer has approved 2-week leave. GR-201 Government Research mission has been formally proposed.",
    events: [
      "⚠️ Structural Airframe delayed 1 week — CS-101 schedule at risk if buffer is low",
      "👷 Engineer on leave — 15 hours of specialized capacity unavailable",
      "📡 GR-201 Government Research contract available — locks in revenue but adds Round 3 load",
      "🚨 DS-301 Propulsion Module (8-week lead time) — ORDER NOW or miss the launch window",
    ],
    decisions: ['missions', 'capacity', 'mrp', 'inventory', 'quality'],
    missionChoices: [
      { id: 'GR-201', type: 'GR', revenue: 12, risk: 'high', label: 'Accept GR-201 (+$12M, adds Round 3 load)' }
    ],
    activeMissions: ['CS-101', 'CS-102'],
  },
  {
    id: 2,
    name: "The Quality Trap",
    phase: "EARLY",
    subtitle: "Cost of quality decisions compound",
    scenario: "CS-101 launches successfully (+reputation). CS-102 has a Guidance Avionics defect detected during final check — rework required: 30 engineer hours, 3-week delay. A Tier B supplier offers a 25% discount. New hire costs $200K but adds capacity in Round 4.",
    events: [
      "✅ CS-101 launched successfully! Reputation +5",
      "🔴 CS-102 Guidance Avionics defect detected — 30 engineer hours for rework",
      "💰 Tier B Avionics supplier: 25% discount but 20% defect rate",
      "👷 New engineer hire: $200K cost, ready in 2 rounds (Round 4)",
    ],
    decisions: ['quality', 'capacity', 'hiring', 'mrp', 'inventory'],
    activeMissions: ['CS-102', 'GR-201'],
  },
  {
    id: 3,
    name: "The Government Audit",
    phase: "MID",
    subtitle: "Prevention investment faces its reckoning",
    scenario: "GR-201 enters active pre-launch preparation. Government auditor reviews your Quality Management records. If Prevention spend < 12% of quality budget, mission is placed on mandatory 3-week hold. DS-301 Propulsion arrives (if ordered Round 1) — or is still 4 weeks out.",
    events: [
      "🔍 Government audit: Prevention spend threshold check",
      "📦 DS-301 Propulsion Module: arrival status depends on Round 1 decision",
      "🤒 Senior engineer sick — 15% specialized capacity lost for this round",
      "⚡ DS-301 Telemetry Array (5-week lead time) — MUST order this round",
    ],
    decisions: ['quality', 'missions', 'capacity', 'mrp', 'lean'],
    activeMissions: ['GR-201', 'DS-301'],
  },
  {
    id: 4,
    name: "Peak Concurrency Crisis",
    phase: "MID",
    subtitle: "Three missions, one team — the real test",
    scenario: "CS-102 launches (if not already). GR-201 in final assembly. DS-301 in mid-production. THREE missions active simultaneously. A supplier reports 15% defect rate on DS-301 Thermal Tiles. Client for CS-103 requests 3-week acceleration with $2M bonus.",
    events: [
      "🎯 THREE missions active simultaneously — maximum resource conflict",
      "⚠️ DS-301 Thermal Tiles: 15% defect batch from supplier",
      "💎 CS-103 acceleration offer: +$2M if delivered 3 weeks early",
      "🔥 Capacity utilization >95% triggers engineer error rate doubling",
    ],
    decisions: ['missions', 'capacity', 'mrp', 'inventory', 'quality'],
    missionChoices: [
      { id: 'CS-103', type: 'CS', revenue: 2, risk: 'medium', label: 'Accept CS-103 acceleration (+$2M bonus)' }
    ],
    activeMissions: ['CS-102', 'GR-201', 'DS-301'],
  },
  {
    id: 5,
    name: "Delayed Consequences Arrive",
    phase: "MID",
    subtitle: "What you planted in Round 1 blooms now",
    scenario: "GR-201 launches. Outcome determined by your Rounds 1–4 quality investment. DS-301 launch readiness is now set. Engineer fatigue event: if fatigue >40%, a documentation error was made in DS-301 final inspection. Two new missions available for Round 7-8 bidding.",
    events: [
      "🚀 GR-201 LAUNCH — outcome based on your cumulative quality investment",
      "📊 DS-301 readiness percentage revealed",
      "😫 Fatigue event: if fatigue >40%, documentation error discovered",
      "📡 New missions for R7-8 available — bid now or lose the contracts",
    ],
    decisions: ['mrp', 'lean', 'capacity', 'missions', 'quality'],
    activeMissions: ['GR-201', 'DS-301', 'CS-103'],
  },
  {
    id: 6,
    name: "Deep-Space Launch & Recovery",
    phase: "LATE",
    subtitle: "The cumulative verdict on your operations",
    scenario: "DS-301 launches — outcome based on all accumulated quality, component, and fatigue decisions. CS-103/CS-104 preparation begins. BONUS MISSION CS-105 revealed: $4M net margin, requires spare capacity AND clean safety record. Tier B avionics supplier announces recall on your batch.",
    events: [
      "🚀 DS-301 LAUNCH — the moment of truth",
      "💎 BONUS: CS-105 available — $4M, needs spare capacity + clean safety record",
      "🔴 Tier B avionics recall — if you used Tier B, mandatory inspection/replacement",
      "🏭 CS-103, CS-104 preparation begins in parallel",
    ],
    decisions: ['missions', 'capacity', 'mrp', 'quality', 'inventory'],
    missionChoices: [
      { id: 'CS-105', type: 'CS', revenue: 4, risk: 'low', label: 'Accept CS-105 Bonus Mission (+$4M)' }
    ],
    activeMissions: ['DS-301', 'CS-103', 'CS-104'],
  },
  {
    id: 7,
    name: "Consolidation & System Efficiency",
    phase: "LATE",
    subtitle: "Lean benefits emerge — or don't",
    scenario: "CS-103 in final assembly. CS-104 mid-production. Lean improvements fully active — teams with investment see reduced Waste Index. CS-104 client requests quality certification: 2 hours (good records) or 15 hours (poor records). Budget trajectory now clear.",
    events: [
      "📈 Lean initiative benefits now active — Waste Index improves for investors",
      "📋 CS-104 quality certification: 2hrs (good records) vs 15hrs (poor records)",
      "💰 Cumulative budget at 85–110% — end profitability visible",
      "🔋 Fatigue index check — mandatory rest period is now cheaper than risk",
    ],
    decisions: ['lean', 'quality', 'capacity', 'mrp', 'missions'],
    activeMissions: ['CS-103', 'CS-104', 'CS-105'],
  },
  {
    id: 8,
    name: "Final Reckoning",
    phase: "LATE",
    subtitle: "All consequences revealed — your legacy as Director",
    scenario: "Final operational round. CS-104 launches. CS-105 launches (if accepted and capacity allows). All eight KPIs finalized. Client satisfaction surveys returned. Reputation Score finalized. No new decisions after this round — all consequences revealed.",
    events: [
      "🏁 FINAL ROUND — all commitments execute",
      "📊 All KPIs finalized and compared",
      "🌟 Reputation Score finalized — cannot be changed",
      "💰 Total P&L calculated — your operational legacy revealed",
    ],
    decisions: ['quality', 'capacity', 'mrp'],
    activeMissions: ['CS-104', 'CS-105'],
  },
];

// ─── INITIAL GAME STATE ───────────────────────────────────────────────────────
const initState = () => ({
  round: 0,
  phase: 'briefing',

  // KPIs
  onTimeRate: 90,
  launchSuccessRate: 95,
  budgetUtilization: 70,
  capacityUtilization: 72,
  inventoryTurnover: 4.2,
  costOfQualityRatio: 8,
  wasteIndex: 15,
  reputationScore: 75,

  // Hidden state
  fatigueIndex: 0,
  tierBSelected: false,
  ds301Ordered: false,
  preventionSpend: 10, // % of quality budget
  leanInvested: false,
  leanRound: null,
  newHireAuthorized: false,
  gr201Accepted: false,
  cs103AccelAccepted: false,
  cs105Accepted: false,

  // Financial
  totalBudget: 144, // $144M total (18 x 8)
  spentBudget: 0,
  revenue: 0,

  // Mission statuses
  missions: {
    'CS-101': { status: 'pending', launched: false, success: null },
    'CS-102': { status: 'in-progress', launched: false, success: null },
    'GR-201': { status: 'pending', launched: false, success: null },
    'DS-301': { status: 'pending', launched: false, success: null },
    'CS-103': { status: 'pending', launched: false, success: null },
    'CS-104': { status: 'pending', launched: false, success: null },
    'CS-105': { status: 'optional', launched: false, success: null },
  },

  // Decisions this round
  decisions: {
    engineerAllocation: 60, // % to primary mission
    overtimeLevel: 0, // %
    mrpOrder: false,
    inventoryBuffer: 1.0, // multiplier
    inspectionHours: 20, // % of capacity
    preventionBudget: 10, // % of quality budget
    tierBSelected: false,
    missionAccept: {},
    leanInitiative: false,
    hireEngineer: false,
  },

  // History for causal display
  history: [],
  roundOutcomes: [],
  alerts: [],

  // UI state
  showResults: false,
  gameOver: false,
  finalScore: null,
});

// ─── GAME LOGIC ENGINE ────────────────────────────────────────────────────────
function computeRoundOutcome(state, decisions, roundId) {
  const outcomes = { events: [], kpiChanges: {}, newState: {} };
  const rnd = roundId;

  let onTime = state.onTimeRate;
  let launch = state.launchSuccessRate;
  let budget = state.budgetUtilization;
  let capacity = state.capacityUtilization;
  let inventory = state.inventoryTurnover;
  let coq = state.costOfQualityRatio;
  let waste = state.wasteIndex;
  let rep = state.reputationScore;
  let fatigue = state.fatigueIndex;
  let spent = state.spentBudget;
  let revenue = state.revenue;

  let tierB = state.tierBSelected || decisions.tierBSelected;
  let prevention = decisions.preventionBudget ?? state.preventionSpend;
  let ds301 = state.ds301Ordered;
  let leanActive = state.leanInvested;
  let lean = leanActive && state.leanRound && rnd >= state.leanRound + 2;

  // ── Overtime & fatigue ──
  const ot = decisions.overtimeLevel || 0;
  if (ot > 15) fatigue = Math.min(100, fatigue + (ot - 15) * 1.5);
  if (ot > 25) { outcomes.events.push({ type: 'warn', msg: 'Extreme overtime! Fatigue accelerating. Quality risk rising.' }); }
  if (decisions.restMandatory) fatigue = Math.max(0, fatigue - 30);

  // ── Capacity utilization ──
  capacity = Math.min(100, 60 + ot * 0.8 + (decisions.engineerAllocation - 50) * 0.2);
  if (capacity > 95) {
    outcomes.events.push({ type: 'danger', msg: 'OVERLOAD: Capacity >95% — engineer error rate doubled this round!' });
    launch = Math.max(60, launch - 8);
    waste = Math.min(80, waste + 10);
  }

  // ── Quality decisions ──
  const inspection = decisions.inspectionHours || 20;
  if (inspection < 15) {
    coq = Math.max(5, coq - 2);
    launch = Math.max(50, launch - 5);
    outcomes.events.push({ type: 'warn', msg: 'Low inspection hours increase defect risk in later rounds.' });
  } else if (inspection > 30) {
    launch = Math.min(99, launch + 3);
    coq = Math.min(40, coq + 3);
  }

  // ── Tier B consequences ──
  if (decisions.tierBSelected) {
    tierB = true;
    spent += 2;
    if (Math.random() < 0.35 || rnd === 6) {
      outcomes.events.push({ type: 'danger', msg: 'Tier B DEFECT BATCH detected! Rework required. +$1.5M cost.' });
      spent += 1.5;
      launch = Math.max(60, launch - 6);
      waste = Math.min(80, waste + 8);
      rep = Math.max(0, rep - 4);
    }
  }

  // ── Round-specific consequences ──
  if (rnd === 1) {
    if (decisions.mrpOrder) {
      ds301 = true;
      outcomes.events.push({ type: 'success', msg: 'DS-301 Propulsion Module ordered ✓ — lead time clock started.' });
    } else {
      outcomes.events.push({ type: 'danger', msg: 'DS-301 Propulsion NOT ordered — launch window may be missed!' });
    }
    if (decisions.missionAccept?.['GR-201']) {
      outcomes.events.push({ type: 'info', msg: 'GR-201 accepted — $12M revenue locked in. Round 3 load increases.' });
      revenue += 12;
    }
    const buf = decisions.inventoryBuffer || 1.0;
    if (buf < 0.8) {
      onTime = Math.max(60, onTime - 8);
      outcomes.events.push({ type: 'warn', msg: 'Lean inventory: Airframe delay caused CS-101 schedule impact!' });
      rep = Math.max(0, rep - 5);
    } else {
      outcomes.events.push({ type: 'success', msg: 'CS-101 successfully on track — good buffer decision.' });
    }
  }

  if (rnd === 2) {
    rep = Math.min(100, rep + 5); // CS-101 success
    revenue += 8; // CS-101 revenue
    outcomes.events.push({ type: 'success', msg: 'CS-101 launched! Reputation +5, Revenue +$8M' });
    
    const rework = 30; // engineer hours lost
    capacity = Math.min(100, capacity + 15);
    spent += 1.8;
    
    if (decisions.tierBSelected) {
      outcomes.events.push({ type: 'warn', msg: 'Tier B selected — 20% defect seed planted for future rounds.' });
    }
    if (decisions.hireEngineer) {
      spent += 0.2;
      outcomes.events.push({ type: 'info', msg: 'New hire authorized — $200K cost. Ready in Round 4.' });
    }
    waste = Math.min(80, waste + 12); // rework waste
  }

  if (rnd === 3) {
    // Government audit
    if (prevention < 12) {
      outcomes.events.push({ type: 'danger', msg: 'AUDIT FAILED! Prevention spend <12%. GR-201 on mandatory 3-week hold!' });
      spent += 2.5;
      rep = Math.max(0, rep - 8);
      onTime = Math.max(50, onTime - 12);
    } else {
      outcomes.events.push({ type: 'success', msg: 'Government audit CLEARED! Quality systems meet threshold ✓' });
      rep = Math.min(100, rep + 3);
    }
    // DS-301 status
    if (!ds301) {
      outcomes.events.push({ type: 'danger', msg: 'DS-301 Propulsion Module still 4 weeks out! Expedite for $1.5M or delay launch?' });
      spent += 1.5;
    }
    // Waste index first reveal
    const wasteBase = 20 + (prevention < 10 ? 10 : 0) + (ot > 20 ? 8 : 0);
    waste = Math.min(80, wasteBase);
    outcomes.events.push({ type: 'info', msg: `Waste Index revealed: ${Math.round(waste)}% — ${waste > 30 ? 'Higher than expected! Most waste from earlier decisions.' : 'Acceptable — good early planning paying off.'}` });
  }

  if (rnd === 4) {
    const accel = decisions.missionAccept?.['CS-103'];
    if (accel) {
      revenue += 2;
      if (capacity > 85) {
        outcomes.events.push({ type: 'danger', msg: 'CS-103 acceleration accepted BUT overallocated! Quality of GR-201 at risk.' });
        launch = Math.max(55, launch - 10);
        rep = Math.max(0, rep - 3);
      } else {
        outcomes.events.push({ type: 'success', msg: 'CS-103 acceleration accepted — capacity model supports it. +$2M!' });
      }
    }
    if (fatigue > 40) {
      outcomes.events.push({ type: 'warn', msg: 'Fatigue >40% — quality micro-failure seeded. Will appear next round.' });
      launch = Math.max(50, launch - 5);
    }
  }

  if (rnd === 5) {
    // GR-201 launch outcome
    const qualMult = prevention >= 12 ? 1.2 : prevention >= 8 ? 1.0 : 0.75;
    const fatigueMult = fatigue > 40 ? 0.85 : 1.0;
    const baseSuccess = 88 * qualMult * fatigueMult;
    if (baseSuccess > 90) {
      outcomes.events.push({ type: 'success', msg: '🚀 GR-201 LAUNCH SUCCESS! Clean mission. Reputation +10!' });
      rep = Math.min(100, rep + 10);
      revenue += 12;
      launch = Math.min(99, launch + 3);
    } else if (baseSuccess > 75) {
      outcomes.events.push({ type: 'warn', msg: '🚀 GR-201 launched with minor anomaly — in-flight correction needed. $1M corrective cost.' });
      rep = Math.max(0, rep - 3);
      spent += 1;
    } else {
      outcomes.events.push({ type: 'danger', msg: '🚀 GR-201 LAUNCH ANOMALY! Major in-flight issue. Reputation -15. $3M corrective cost.' });
      rep = Math.max(0, rep - 15);
      spent += 3;
      launch = Math.max(40, launch - 12);
    }
    // DS-301 readiness
    const readiness = ds301 ? 85 : 55;
    outcomes.events.push({ type: readiness > 80 ? 'success' : 'warn', msg: `DS-301 Readiness: ${readiness}% — ${readiness > 80 ? 'On track for Round 6 launch.' : 'At risk! Will require expediting.'}` });
    if (decisions.leanInitiative) {
      outcomes.events.push({ type: 'info', msg: 'Lean initiative started — benefits begin in Round 7.' });
      spent += 0.5;
    }
  }

  if (rnd === 6) {
    // DS-301 launch
    const qualBase = prevention >= 12 ? 92 : prevention >= 8 ? 82 : 68;
    const dsSuccess = ds301 ? qualBase : qualBase - 15;
    if (dsSuccess > 85) {
      outcomes.events.push({ type: 'success', msg: '🚀 DS-301 DEEP-SPACE LAUNCH SUCCESS! The mission of the decade. Reputation +15!' });
      rep = Math.min(100, rep + 15);
      revenue += 18;
    } else if (dsSuccess > 70) {
      outcomes.events.push({ type: 'warn', msg: '🚀 DS-301 launched with complications — partial mission success. Reputation +5.' });
      rep = Math.min(100, rep + 5);
      revenue += 10;
    } else {
      outcomes.events.push({ type: 'danger', msg: '🚀 DS-301 MISSION FAILURE! Launch catastrophe. Reputation -25. $8M damages.' });
      rep = Math.max(0, rep - 25);
      spent += 8;
    }
    // Tier B recall
    if (tierB) {
      outcomes.events.push({ type: 'danger', msg: 'Tier B RECALL CONFIRMED — full inspection/replacement: $2M. Your total Tier B cost now exceeds savings.' });
      spent += 2;
      rep = Math.max(0, rep - 5);
    }
    if (decisions.missionAccept?.['CS-105']) {
      if (capacity < 80 && rep > 70) {
        outcomes.events.push({ type: 'success', msg: 'CS-105 Bonus Mission accepted — capacity supports it!' });
        revenue += 4;
      } else {
        outcomes.events.push({ type: 'warn', msg: 'CS-105 accepted but constraints tight — execution risk elevated.' });
      }
    }
  }

  if (rnd === 7) {
    if (lean) {
      waste = Math.max(8, waste - 18);
      capacity = Math.max(60, capacity - 8);
      outcomes.events.push({ type: 'success', msg: `Lean investment paying off! Waste Index reduced to ${Math.round(waste)}%. Engineer efficiency up.` });
    }
    // Quality cert
    const certHours = prevention >= 12 ? 2 : 15;
    if (certHours > 5) {
      spent += 0.3;
      outcomes.events.push({ type: 'warn', msg: `CS-104 quality certification: ${certHours} hours needed (poor records). 13 extra hours wasted vs. well-managed teams.` });
    } else {
      outcomes.events.push({ type: 'success', msg: 'CS-104 quality certification: only 2 hours! Clean records pay dividends.' });
    }
  }

  if (rnd === 8) {
    revenue += 8; // CS-104
    outcomes.events.push({ type: 'success', msg: '🏁 FINAL ROUND — all operations concluding. Final KPIs being calculated...' });
    if (lean) waste = Math.max(6, waste - 5);
    rep = Math.max(0, Math.min(100, rep + (onTime > 85 ? 3 : -3)));
  }

  // Base budget from operations
  spent += 18 * 0.75; // base ops cost per round
  spent += ot * 0.05; // overtime cost
  budget = Math.min(100, (spent / state.totalBudget) * 100);

  // Inventory turnover
  const buf2 = decisions.inventoryBuffer || 1.0;
  inventory = Math.max(1.5, Math.min(8, 4.5 / buf2 + (lean ? 0.8 : 0)));

  // On-time rate based on capacity and inventory
  if (capacity < 70) onTime = Math.max(50, onTime - 5);
  if (capacity > 90 && !lean) onTime = Math.max(50, onTime - 3);
  if (buf2 >= 1.2 && ds301) onTime = Math.min(99, onTime + 2);

  // Waste index ongoing
  if (!lean && ot > 20) waste = Math.min(80, waste + 5);
  if (lean) waste = Math.max(6, waste - 3);

  return {
    events: outcomes.events,
    newKPIs: {
      onTimeRate: Math.round(Math.max(0, Math.min(100, onTime))),
      launchSuccessRate: Math.round(Math.max(0, Math.min(99, launch))),
      budgetUtilization: Math.round(Math.max(0, Math.min(100, budget))),
      capacityUtilization: Math.round(Math.max(0, Math.min(100, capacity))),
      inventoryTurnover: Math.round(inventory * 10) / 10,
      costOfQualityRatio: Math.round(Math.max(5, Math.min(50, coq))),
      wasteIndex: Math.round(Math.max(5, Math.min(80, waste))),
      reputationScore: Math.round(Math.max(0, Math.min(100, rep))),
    },
    newHidden: {
      fatigueIndex: Math.round(Math.max(0, Math.min(100, fatigue))),
      tierBSelected: tierB,
      ds301Ordered: ds301,
      preventionSpend: prevention,
      spentBudget: Math.round(spent * 10) / 10,
      revenue: Math.round(revenue * 10) / 10,
      leanInvested: state.leanInvested || decisions.leanInitiative,
      leanRound: state.leanRound ?? (decisions.leanInitiative ? rnd : null),
      newHireAuthorized: state.newHireAuthorized || decisions.hireEngineer,
      gr201Accepted: state.gr201Accepted || decisions.missionAccept?.['GR-201'],
      cs103AccelAccepted: state.cs103AccelAccepted || decisions.missionAccept?.['CS-103'],
      cs105Accepted: state.cs105Accepted || decisions.missionAccept?.['CS-105'],
    }
  };
}

// ─── MAIN GAME COMPONENT ──────────────────────────────────────────────────────
export default function SpaceTimeSimulation() {
  const [gs, setGs] = useState(initState());
  const [decisions, setDecisions] = useState({
    engineerAllocation: 60,
    overtimeLevel: 0,
    mrpOrder: false,
    inventoryBuffer: 1.0,
    inspectionHours: 20,
    preventionBudget: 10,
    tierBSelected: false,
    missionAccept: {},
    leanInitiative: false,
    hireEngineer: false,
    restMandatory: false,
  });
  const [activeTab, setActiveTab] = useState('situation');
  const [toasts, setToasts] = useState([]);
  const [animating, setAnimating] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [introStep, setIntroStep] = useState(0);
  const [showRoundResults, setShowRoundResults] = useState(false);
  const [lastOutcome, setLastOutcome] = useState(null);
  const [prevKPIs, setPrevKPIs] = useState(null);

  const addToast = useCallback((type, title, msg) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, type, title, msg }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 5000);
  }, []);

  const updateDecision = (key, val) => {
    setDecisions(d => ({ ...d, [key]: val }));
  };

  const toggleMission = (mId) => {
    setDecisions(d => ({
      ...d,
      missionAccept: { ...d.missionAccept, [mId]: !d.missionAccept[mId] }
    }));
  };

  const submitRound = () => {
    if (animating) return;
    setAnimating(true);
    const round = gs.round;
    const outcome = computeRoundOutcome(gs, decisions, round);
    
    setPrevKPIs({
      onTimeRate: gs.onTimeRate, launchSuccessRate: gs.launchSuccessRate,
      budgetUtilization: gs.budgetUtilization, capacityUtilization: gs.capacityUtilization,
      inventoryTurnover: gs.inventoryTurnover, costOfQualityRatio: gs.costOfQualityRatio,
      wasteIndex: gs.wasteIndex, reputationScore: gs.reputationScore,
    });

    const newState = {
      ...gs,
      ...outcome.newKPIs,
      ...outcome.newHidden,
      round: round + 1,
      history: [...gs.history, { round, decisions: { ...decisions } }],
      roundOutcomes: [...gs.roundOutcomes, outcome],
      showResults: false,
      gameOver: round + 1 > 8,
    };

    if (round + 1 > 8) {
      // Calculate final score
      const score = Math.round(
        newState.onTimeRate * 0.20 +
        newState.launchSuccessRate * 0.20 +
        (100 - newState.budgetUtilization) * 0.15 +
        newState.reputationScore * 0.20 +
        Math.min(100, newState.inventoryTurnover * 12) * 0.10 +
        newState.costOfQualityRatio * 0.15
      );
      newState.finalScore = score;
      newState.gameOver = true;
    }

    setLastOutcome(outcome);
    setTimeout(() => {
      setGs(newState);
      setShowRoundResults(true);
      setAnimating(false);
      setActiveTab('situation');
      // Reset decisions for next round
      setDecisions({
        engineerAllocation: 60, overtimeLevel: 0, mrpOrder: false,
        inventoryBuffer: 1.0, inspectionHours: 20, preventionBudget: newState.preventionSpend,
        tierBSelected: false, missionAccept: {}, leanInitiative: false,
        hireEngineer: false, restMandatory: false,
      });
    }, 1000);
  };

  const closeResults = () => {
    setShowRoundResults(false);
    if (gs.gameOver) {
      setActiveTab('final');
    }
  };

  const resetGame = () => {
    setGs(initState());
    setDecisions({
      engineerAllocation: 60, overtimeLevel: 0, mrpOrder: false,
      inventoryBuffer: 1.0, inspectionHours: 20, preventionBudget: 10,
      tierBSelected: false, missionAccept: {}, leanInitiative: false,
      hireEngineer: false, restMandatory: false,
    });
    setShowIntro(true);
    setIntroStep(0);
    setShowRoundResults(false);
    setLastOutcome(null);
    setPrevKPIs(null);
    setActiveTab('situation');
  };

  const currentRound = ROUNDS_DATA[Math.min(gs.round, 8)];
  const isLastRound = gs.round >= 8;
  const isBriefing = gs.round === 0;

  // ── INTRO SCREEN ──
  if (showIntro) {
    const steps = [
      {
        title: "SPACETIME AEROSPACE",
        sub: "Operations Management Simulation",
        body: "You are the Director of Operations of the most ambitious commercial space company on Earth. Eight months, nine missions, and infinite ways to succeed — or fail catastrophically.",
        icon: "🚀",
        btn: "BEGIN BRIEFING",
      },
      {
        title: "YOUR MISSION",
        sub: "Balance Operations & Business Health",
        body: "Manage three mission types simultaneously: Commercial Satellite launches (high volume, tight windows), Government Research (maximum reliability), and Deep-Space Cargo (custom, complex, unforgiving). Every decision has consequences — some visible immediately, some 4 rounds later.",
        icon: "🌌",
        btn: "UNDERSTOOD",
      },
      {
        title: "HOW TO PLAY",
        sub: "Five Decision Domains Each Round",
        body: "Each round, you control: Engineer Capacity allocation, Mission acceptance/rejection, MRP component ordering, Inventory buffer levels, and Quality investment. Watch your 8 KPIs. Some problems surface with a delay — you will be making decisions whose consequences you cannot yet see.",
        icon: "⚙️",
        btn: "LAUNCH SIMULATION",
      },
    ];
    const s = steps[introStep];
    return (
      <div style={{ minHeight: '100vh', background: 'var(--void)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <GlobalStyles />
        <StarField />
        <div className="grid-bg" style={{ position: 'fixed', inset: 0, opacity: 0.4, zIndex: 0 }} />
        
        {/* Animated rings */}
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', border: '1px solid rgba(0,212,255,0.08)', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', animation: 'spin-slow 30s linear infinite' }} />
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', border: '1px solid rgba(168,85,247,0.08)', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', animation: 'spin-slow 20s linear infinite reverse' }} />

        <div style={{ position: 'relative', zIndex: 10, maxWidth: 600, padding: '40px 20px', textAlign: 'center', animation: 'slide-in-up 0.5s ease' }} key={introStep}>
          <div style={{ fontSize: 80, marginBottom: 24, animation: 'float 3s ease-in-out infinite' }}>{s.icon}</div>
          <div className="orbitron shimmer-text" style={{ fontSize: 32, fontWeight: 900, letterSpacing: '0.08em', marginBottom: 8 }}>{s.title}</div>
          <div style={{ fontSize: 14, color: 'var(--plasma)', fontFamily: "'Exo 2'", marginBottom: 24, letterSpacing: '0.15em', textTransform: 'uppercase' }}>{s.sub}</div>
          <div className="panel" style={{ padding: '24px 28px', marginBottom: 32, textAlign: 'left' }}>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(232,244,253,0.85)' }}>{s.body}</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
            {introStep > 0 && (
              <button className="btn btn-ghost" style={{ padding: '12px 24px', borderRadius: 8 }} onClick={() => setIntroStep(i => i - 1)}>← BACK</button>
            )}
            <button className="btn btn-plasma" style={{ padding: '14px 32px', borderRadius: 8, fontSize: 12 }} onClick={() => {
              if (introStep < steps.length - 1) setIntroStep(i => i + 1);
              else setShowIntro(false);
            }}>{s.btn} →</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 20 }}>
            {steps.map((_, i) => (
              <div key={i} style={{ width: i === introStep ? 24 : 8, height: 8, borderRadius: 4, background: i === introStep ? 'var(--plasma)' : 'rgba(0,212,255,0.2)', transition: 'all 0.3s' }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── GAME OVER SCREEN ──
  if (gs.gameOver && activeTab === 'final') {
    const score = gs.finalScore ?? 72;
    const grade = score >= 90 ? { label: 'STELLAR', color: '#fcd34d', icon: '🌟' } :
                  score >= 80 ? { label: 'EXCELLENT', color: '#10b981', icon: '✅' } :
                  score >= 70 ? { label: 'COMPETENT', color: '#00d4ff', icon: '👨‍🚀' } :
                  score >= 60 ? { label: 'STRUGGLING', color: '#f59e0b', icon: '⚠️' } :
                                { label: 'CRITICAL', color: '#ef4444', icon: '💥' };
    return (
      <div style={{ minHeight: '100vh', background: 'var(--void)', padding: '40px 20px', position: 'relative' }}>
        <GlobalStyles />
        <StarField />
        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <div style={{ textAlign: 'center', marginBottom: 40, animation: 'slide-in-up 0.5s ease' }}>
            <div style={{ fontSize: 60, marginBottom: 16, animation: 'float 3s ease-in-out infinite' }}>{grade.icon}</div>
            <div className="orbitron" style={{ fontSize: 14, color: 'var(--muted)', letterSpacing: '0.3em', marginBottom: 8 }}>SIMULATION COMPLETE — FINAL ASSESSMENT</div>
            <div className="orbitron shimmer-text" style={{ fontSize: 48, fontWeight: 900, letterSpacing: '0.05em' }}>SPACETIME AEROSPACE</div>
            <div className="orbitron" style={{ fontSize: 20, color: grade.color, marginTop: 8 }}>{grade.label} DIRECTOR</div>
          </div>

          {/* Score */}
          <div className="panel" style={{ padding: 32, marginBottom: 24, textAlign: 'center', animation: 'slide-in-up 0.5s 0.2s ease both' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 60, flexWrap: 'wrap' }}>
              <div>
                <div className="orbitron" style={{ fontSize: 64, color: grade.color, fontWeight: 900, textShadow: `0 0 30px ${grade.color}66` }}>{score}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Final Score</div>
              </div>
              <div>
                <div className="orbitron" style={{ fontSize: 64, color: 'var(--plasma)', fontWeight: 900 }}>{gs.reputationScore}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Reputation</div>
              </div>
              <div>
                <div className="orbitron" style={{ fontSize: 64, color: gs.revenue - gs.spentBudget > 0 ? 'var(--success)' : 'var(--danger)', fontWeight: 900 }}>
                  {gs.revenue - gs.spentBudget > 0 ? '+' : ''}{Math.round(gs.revenue - gs.spentBudget)}M
                </div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Net P&L ($)</div>
              </div>
            </div>
          </div>

          {/* KPI Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24, animation: 'slide-in-up 0.5s 0.3s ease both' }}>
            {[
              { label: 'On-Time Rate', val: gs.onTimeRate, color: '#00d4ff', icon: '⏱️' },
              { label: 'Launch Success', val: gs.launchSuccessRate, color: '#10b981', icon: '🚀' },
              { label: 'Reputation', val: gs.reputationScore, color: '#a855f7', icon: '⭐' },
              { label: 'Waste Index', val: gs.wasteIndex, color: gs.wasteIndex < 20 ? '#10b981' : gs.wasteIndex < 35 ? '#f59e0b' : '#ef4444', icon: '♻️', invert: true },
              { label: 'Budget Used', val: gs.budgetUtilization, color: gs.budgetUtilization < 85 ? '#10b981' : '#ef4444', icon: '💰' },
              { label: 'Capacity Util', val: gs.capacityUtilization, color: '#f59e0b', icon: '⚡' },
              { label: 'Inv. Turnover', val: Math.min(100, gs.inventoryTurnover * 12), color: '#00d4ff', icon: '📦', display: `${gs.inventoryTurnover}x` },
              { label: 'Cost of Quality', val: Math.min(100, gs.costOfQualityRatio * 2), color: '#a855f7', icon: '🔬', display: `${gs.costOfQualityRatio}%` },
            ].map(kpi => (
              <div key={kpi.label} className="panel" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{kpi.icon}</div>
                <div className="orbitron" style={{ fontSize: 22, fontWeight: 700, color: kpi.color }}>{kpi.display ?? `${kpi.val}%`}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{kpi.label}</div>
              </div>
            ))}
          </div>

          {/* Key decisions impact */}
          <div className="panel" style={{ padding: 24, marginBottom: 24, animation: 'slide-in-up 0.5s 0.4s ease both' }}>
            <div className="orbitron" style={{ fontSize: 12, color: 'var(--plasma)', letterSpacing: '0.2em', marginBottom: 16 }}>OPERATIONAL DEBRIEF — KEY DECISIONS</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { q: 'DS-301 Propulsion ordered in Round 1?', v: gs.ds301Ordered, good: 'YES — Proper MRP planning enabled on-time DS-301 launch', bad: 'NO — Lead time miss caused launch crisis in Rounds 3-5' },
                { q: 'Tier B supplier selected?', v: !gs.tierBSelected, good: 'NO — Total cost of quality preserved. No recall exposure.', bad: 'YES — Apparent savings eliminated by defects and Round 6 recall.' },
                { q: 'Prevention spend ≥12%?', v: gs.preventionSpend >= 12, good: 'YES — Government audit cleared naturally. GR-201 protected.', bad: 'NO — Emergency compliance cost 3-5x preventive investment.' },
                { q: 'Lean initiative invested?', v: gs.leanInvested, good: 'YES — Waste Index reduced. Round 7-8 efficiency improved.', bad: 'NO — Waste compounded. No operational buffer in late rounds.' },
              ].map(item => (
                <div key={item.q} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: 14, border: `1px solid ${item.v ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}` }}>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>{item.q}</div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <span style={{ fontSize: 14, flexShrink: 0 }}>{item.v ? '✅' : '❌'}</span>
                    <div style={{ fontSize: 12, color: item.v ? '#10b981' : '#ef4444', lineHeight: 1.5 }}>{item.v ? item.good : item.bad}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
            <button className="btn btn-plasma" style={{ padding: '14px 32px', borderRadius: 8, fontSize: 12 }} onClick={resetGame}>
              🔄 PLAY AGAIN
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── MAIN GAME UI ──
  const phaseColors = { BRIEFING: '#00d4ff', EARLY: '#a855f7', MID: '#f59e0b', LATE: '#10b981' };
  const phaseColor = phaseColors[currentRound?.phase] ?? '#00d4ff';
  const roundData = currentRound;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--void)', position: 'relative' }}>
      <GlobalStyles />
      <StarField />
      <div className="grid-bg" style={{ position: 'fixed', inset: 0, opacity: 0.3, zIndex: 0, pointerEvents: 'none' }} />
      <Toast toasts={toasts} />

      {/* Round Results Modal */}
      {showRoundResults && lastOutcome && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(1,4,8,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div className="panel" style={{ maxWidth: 600, width: '100%', padding: 32, animation: 'slide-in-up 0.4s ease', maxHeight: '85vh', overflowY: 'auto' }}>
            <div className="orbitron" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.3em', marginBottom: 6 }}>ROUND {gs.round - 1} — OUTCOME REPORT</div>
            <div className="orbitron" style={{ fontSize: 20, color: phaseColor, marginBottom: 24 }}>Operational Consequences Revealed</div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
              {lastOutcome.events.map((ev, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 10, alignItems: 'flex-start',
                  background: ev.type === 'danger' ? 'rgba(239,68,68,0.08)' : ev.type === 'success' ? 'rgba(16,185,129,0.08)' : ev.type === 'warn' ? 'rgba(245,158,11,0.08)' : 'rgba(0,212,255,0.05)',
                  border: `1px solid ${ev.type === 'danger' ? 'rgba(239,68,68,0.2)' : ev.type === 'success' ? 'rgba(16,185,129,0.2)' : ev.type === 'warn' ? 'rgba(245,158,11,0.2)' : 'rgba(0,212,255,0.1)'}`,
                  borderRadius: 8, padding: '10px 14px',
                  animation: `slide-in-up 0.3s ${i * 0.08}s ease both`
                }}>
                  <span style={{ fontSize: 16, flexShrink: 0 }}>{ev.type === 'danger' ? '🔴' : ev.type === 'success' ? '🟢' : ev.type === 'warn' ? '🟡' : '🔵'}</span>
                  <span style={{ fontSize: 12.5, lineHeight: 1.5, color: 'rgba(232,244,253,0.9)' }}>{ev.msg}</span>
                </div>
              ))}
            </div>

            {/* KPI Changes */}
            {prevKPIs && (
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>KPI Movement This Round</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {[
                    { key: 'reputationScore', label: 'Reputation', icon: '⭐', color: '#a855f7' },
                    { key: 'launchSuccessRate', label: 'Launch Success', icon: '🚀', color: '#10b981' },
                    { key: 'onTimeRate', label: 'On-Time Rate', icon: '⏱️', color: '#00d4ff' },
                    { key: 'wasteIndex', label: 'Waste Index', icon: '♻️', color: '#f59e0b', invert: true },
                  ].map(kpi => {
                    const prev = prevKPIs[kpi.key] ?? 0;
                    const curr = gs[kpi.key] ?? 0;
                    const diff = curr - prev;
                    const good = kpi.invert ? diff < 0 : diff > 0;
                    return (
                      <div key={kpi.key} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                          <span>{kpi.icon}</span>
                          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{kpi.label}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <span className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{prev}</span>
                          <span style={{ color: 'rgba(255,255,255,0.3)' }}>→</span>
                          <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: kpi.color }}>{curr}</span>
                          {diff !== 0 && <span style={{ fontSize: 10, color: good ? '#10b981' : '#ef4444' }}>{diff > 0 ? '+' : ''}{diff}</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <button className="btn btn-plasma" style={{ width: '100%', padding: '14px', borderRadius: 8, fontSize: 12 }} onClick={closeResults}>
              {gs.gameOver ? '🏁 VIEW FINAL RESULTS' : `→ ADVANCE TO ROUND ${gs.round}`}
            </button>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{ background: 'linear-gradient(180deg, rgba(4,13,26,0.99), rgba(4,13,26,0.9))', borderBottom: '1px solid rgba(0,212,255,0.12)', padding: '0 24px' }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ fontSize: 24 }}>🚀</div>
              <div>
                <div className="orbitron glow-text-plasma" style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.1em' }}>SPACETIME AEROSPACE</div>
                <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.2em' }}>OPERATIONS MANAGEMENT SIMULATION</div>
              </div>
            </div>
            
            {/* Round indicator */}
            <div style={{ display: 'flex', align: 'center', gap: 6, alignItems: 'center' }}>
              {[0,1,2,3,4,5,6,7,8].map(r => (
                <div key={r} style={{
                  width: r === gs.round ? 28 : r < gs.round ? 10 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: r === gs.round ? phaseColor : r < gs.round ? `${phaseColors[ROUNDS_DATA[r]?.phase]}66` : 'rgba(255,255,255,0.1)',
                  transition: 'all 0.3s',
                  boxShadow: r === gs.round ? `0 0 8px ${phaseColor}` : 'none',
                }} />
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div className="panel" style={{ padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 12 }}>⭐</span>
                <div>
                  <div className="mono" style={{ fontSize: 14, color: '#a855f7' }}>{gs.reputationScore}</div>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>REPUTATION</div>
                </div>
              </div>
              <div className="panel" style={{ padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 12 }}>💰</span>
                <div>
                  <div className="mono" style={{ fontSize: 14, color: gs.revenue - gs.spentBudget >= 0 ? '#10b981' : '#ef4444' }}>
                    {gs.revenue - gs.spentBudget >= 0 ? '+' : ''}{Math.round(gs.revenue - gs.spentBudget)}M
                  </div>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>NET P&L</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="badge" style={{ background: `${phaseColor}22`, color: phaseColor, border: `1px solid ${phaseColor}44` }}>
                    {roundData?.phase}
                  </div>
                  <div className="orbitron" style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>
                    {gs.round >= 8 ? 'COMPLETE' : `ROUND ${gs.round} / 8`}
                  </div>
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{roundData?.name}</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
          
          {/* LEFT COLUMN */}
          <div>
            {/* Round Header */}
            <div className="panel" style={{ padding: '20px 24px', marginBottom: 20, borderColor: `${phaseColor}44` }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <div className="badge" style={{ background: `${phaseColor}22`, color: phaseColor, border: `1px solid ${phaseColor}44`, fontSize: 10 }}>
                      {isBriefing ? 'ROUND 0 — BRIEFING' : `ROUND ${gs.round} OF 8`}
                    </div>
                    <div style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.1)' }} />
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{roundData?.subtitle}</div>
                  </div>
                  <div className="orbitron" style={{ fontSize: 22, color: 'var(--star)', fontWeight: 700, marginBottom: 10 }}>{roundData?.name}</div>
                  <div style={{ fontSize: 13.5, color: 'rgba(232,244,253,0.75)', lineHeight: 1.7, maxWidth: 680 }}>{roundData?.scenario}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end', flexShrink: 0 }}>
                  <ProgressRing value={gs.reputationScore} size={70} strokeWidth={5} color="#a855f7" sublabel="REP" />
                </div>
              </div>

              {/* Events */}
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {roundData?.events?.map((ev, i) => (
                  <div key={i} style={{ fontSize: 12.5, color: 'rgba(232,244,253,0.7)', display: 'flex', gap: 8, alignItems: 'flex-start', lineHeight: 1.5 }}>
                    <span style={{ flexShrink: 0 }}>{ev.split(' ').slice(0, 1).join(' ')}</span>
                    <span>{ev.split(' ').slice(1).join(' ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tab Navigation */}
            {!isBriefing && (
              <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 20 }}>
                {[
                  { id: 'situation', label: 'SITUATION', icon: '📡' },
                  { id: 'capacity', label: 'CAPACITY', icon: '⚡' },
                  { id: 'supply', label: 'MRP & SUPPLY', icon: '📦' },
                  { id: 'quality', label: 'QUALITY', icon: '🔬' },
                  ...(roundData?.missionChoices ? [{ id: 'missions', label: 'MISSIONS', icon: '🛸' }] : []),
                ].map(tab => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={`btn ${activeTab === tab.id ? 'tab-active' : 'tab-inactive'}`}
                    style={{ padding: '12px 16px', borderRadius: 0, background: 'transparent', fontSize: 10, display: 'flex', alignItems: 'center', gap: 6, letterSpacing: '0.12em' }}>
                    <span>{tab.icon}</span> {tab.label}
                  </button>
                ))}
              </div>
            )}

            {/* TAB CONTENT */}
            <div className="section-anim" key={`${gs.round}-${activeTab}`}>
              
              {/* SITUATION TAB */}
              {activeTab === 'situation' && (
                <div>
                  {/* Active Missions */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>Active Mission Portfolio</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                      {Object.entries(gs.missions).filter(([k, v]) => v.status !== 'optional' || gs.cs105Accepted).map(([mId, mission]) => {
                        const type = mId.split('-')[0];
                        const mt = MISSION_TYPES[type];
                        if (!mt) return null;
                        const isActive = roundData?.activeMissions?.includes(mId);
                        return (
                          <div key={mId} className="panel" style={{
                            padding: 14, opacity: mission.launched ? 0.5 : 1,
                            borderColor: isActive ? `${mt.color}44` : 'rgba(255,255,255,0.06)',
                          }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                              <div>
                                <div style={{ fontSize: 11, fontFamily: "'Orbitron'", fontWeight: 600, color: mt.color }}>{mId}</div>
                                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{mt.short}</div>
                              </div>
                              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                                <span style={{ fontSize: 18 }}>{mt.icon}</span>
                                <span className={`badge badge-${mission.launched ? 'muted' : isActive ? 'success' : 'plasma'}`} style={{ fontSize: 9 }}>
                                  {mission.launched ? 'LAUNCHED' : isActive ? 'ACTIVE' : 'QUEUED'}
                                </span>
                              </div>
                            </div>
                            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{mt.desc.substring(0, 60)}...</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hidden State Indicators */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>System Status Indicators</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                      {[
                        { label: 'DS-301 Propulsion', val: gs.ds301Ordered ? '✓ Ordered (R1)' : '⚠ Not Ordered', color: gs.ds301Ordered ? '#10b981' : '#ef4444', icon: '🚀', tip: 'Must be ordered Round 1 for on-time DS-301 launch' },
                        { label: 'Engineer Fatigue', val: `${gs.fatigueIndex}%`, color: gs.fatigueIndex < 20 ? '#10b981' : gs.fatigueIndex < 40 ? '#f59e0b' : '#ef4444', icon: '😫', tip: 'Fatigue >40% seeds quality failures' },
                        { label: 'Tier B Supplier', val: gs.tierBSelected ? '⚠ Active — recall risk' : '✓ Tier A only', color: gs.tierBSelected ? '#ef4444' : '#10b981', icon: '🏭', tip: 'Tier B recall guaranteed Round 6 if used' },
                        { label: 'Lean Investment', val: gs.leanInvested ? `✓ Round ${gs.leanRound}` : 'Not Started', color: gs.leanInvested ? '#10b981' : '#f59e0b', icon: '📈', tip: 'Lean benefits appear 2 rounds after investment' },
                        { label: 'Prevention Spend', val: `${gs.preventionSpend}%`, color: gs.preventionSpend >= 12 ? '#10b981' : '#ef4444', icon: '🛡️', tip: 'Must be ≥12% to pass government audit' },
                        { label: 'Workforce', val: gs.newHireAuthorized ? '23 engineers' : '20 engineers', color: '#00d4ff', icon: '👷', tip: 'New hire adds capacity in Round 4' },
                      ].map(item => (
                        <div key={item.label} className="panel tooltip" data-tip={item.tip} style={{ padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span>{item.icon}</span>
                            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{item.label}</span>
                          </div>
                          <span className="mono" style={{ fontSize: 12, color: item.color, fontWeight: 600 }}>{item.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Reflection prompt */}
                  {gs.round >= 3 && (
                    <div className="panel panel-aurora" style={{ padding: 16 }}>
                      <div style={{ fontSize: 11, color: '#a855f7', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 10 }}>🔍 Reflection Prompt</div>
                      <div style={{ fontSize: 13, color: 'rgba(232,244,253,0.8)', lineHeight: 1.7 }}>
                        {gs.round === 3 && "Your Waste Index is now visible. Break down its sources — which were caused by your decisions vs. system events?"}
                        {gs.round === 4 && "Map every engineer-hour across your three active missions. Where are the gaps? What did you choose NOT to do?"}
                        {gs.round === 5 && "The GR-201 outcome is a direct function of Rounds 1-4 decisions. Trace the causal chain from your quality budget to today's result."}
                        {gs.round >= 6 && "Write a 3-decision post-mortem: which choices most determined your DS-301 outcome, and at what round could each have been corrected at minimum cost?"}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* CAPACITY TAB */}
              {activeTab === 'capacity' && (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
                    {/* Engineer Allocation */}
                    <div className="panel" style={{ padding: 20 }}>
                      <div style={{ fontSize: 12, color: 'var(--plasma)', marginBottom: 4, fontFamily: "'Orbitron'", letterSpacing: '0.1em' }}>ENGINEER ALLOCATION</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>% of 240hrs to primary mission</div>
                      <input type="range" min={30} max={100} value={decisions.engineerAllocation}
                        onChange={e => updateDecision('engineerAllocation', Number(e.target.value))}
                        className="slider-track" style={{ marginBottom: 10 }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Min: 30%</span>
                        <span className="mono" style={{ fontSize: 16, color: 'var(--plasma)', fontWeight: 700 }}>{decisions.engineerAllocation}%</span>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Max: 100%</span>
                      </div>
                      {decisions.engineerAllocation > 85 && (
                        <div style={{ marginTop: 10, fontSize: 11, color: '#f59e0b', background: 'rgba(245,158,11,0.08)', padding: '6px 10px', borderRadius: 6, border: '1px solid rgba(245,158,11,0.2)' }}>
                          ⚠️ High allocation — secondary missions may fall behind
                        </div>
                      )}
                    </div>

                    {/* Overtime */}
                    <div className="panel" style={{ padding: 20 }}>
                      <div style={{ fontSize: 12, color: '#f59e0b', marginBottom: 4, fontFamily: "'Orbitron'", letterSpacing: '0.1em' }}>OVERTIME LEVEL</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>% extra capacity (accumulates fatigue)</div>
                      <input type="range" min={0} max={50} value={decisions.overtimeLevel}
                        onChange={e => updateDecision('overtimeLevel', Number(e.target.value))}
                        className="slider-track slider-nova" style={{ marginBottom: 10 }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>None</span>
                        <span className="mono" style={{ fontSize: 16, color: decisions.overtimeLevel > 15 ? '#ef4444' : '#f59e0b', fontWeight: 700 }}>{decisions.overtimeLevel}%</span>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Max</span>
                      </div>
                      {decisions.overtimeLevel > 15 && (
                        <div style={{ marginTop: 10, fontSize: 11, color: '#ef4444', background: 'rgba(239,68,68,0.08)', padding: '6px 10px', borderRadius: 6, border: '1px solid rgba(239,68,68,0.2)' }}>
                          🔴 &gt;15% overtime — fatigue index +{Math.round((decisions.overtimeLevel - 15) * 1.5)} this round
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Fatigue Management */}
                  <div className="panel" style={{ padding: 20, marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--plasma)', fontFamily: "'Orbitron'", letterSpacing: '0.1em' }}>ENGINEER FATIGUE STATUS</div>
                        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Current accumulated fatigue across your team</div>
                      </div>
                      <div className="badge" style={{ 
                        background: gs.fatigueIndex < 20 ? 'rgba(16,185,129,0.15)' : gs.fatigueIndex < 40 ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.15)',
                        color: gs.fatigueIndex < 20 ? '#10b981' : gs.fatigueIndex < 40 ? '#f59e0b' : '#ef4444',
                        border: `1px solid ${gs.fatigueIndex < 20 ? 'rgba(16,185,129,0.3)' : gs.fatigueIndex < 40 ? 'rgba(245,158,11,0.3)' : 'rgba(239,68,68,0.3)'}`,
                        fontSize: 13, padding: '6px 14px'
                      }}>
                        {gs.fatigueIndex < 20 ? 'NOMINAL' : gs.fatigueIndex < 40 ? 'ELEVATED' : 'CRITICAL'}: {gs.fatigueIndex}%
                      </div>
                    </div>
                    <div className="kpi-bar" style={{ height: 10, marginBottom: 12 }}>
                      <div className="kpi-fill" style={{ width: `${gs.fatigueIndex}%`, background: gs.fatigueIndex < 20 ? 'linear-gradient(90deg, #065f46, #10b981)' : gs.fatigueIndex < 40 ? 'linear-gradient(90deg, #92400e, #f59e0b)' : 'linear-gradient(90deg, #7f1d1d, #ef4444)' }} />
                    </div>
                    {gs.fatigueIndex > 25 && (
                      <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 13 }}>
                        <input type="checkbox" checked={decisions.restMandatory} onChange={e => updateDecision('restMandatory', e.target.checked)} style={{ width: 16, height: 16, accentColor: 'var(--success)' }} />
                        <span style={{ color: 'rgba(232,244,253,0.8)' }}>Authorize mandatory rest period <span style={{ color: 'var(--success)' }}>(–20 hrs capacity this round, –30 fatigue)</span></span>
                      </label>
                    )}
                  </div>

                  {/* New Hire Decision */}
                  {gs.round <= 3 && !gs.newHireAuthorized && (
                    <div className="panel panel-nova" style={{ padding: 20 }}>
                      <div style={{ fontSize: 12, color: 'var(--nova)', fontFamily: "'Orbitron'", letterSpacing: '0.1em', marginBottom: 8 }}>WORKFORCE EXPANSION</div>
                      <div style={{ fontSize: 13, color: 'rgba(232,244,253,0.75)', marginBottom: 14, lineHeight: 1.6 }}>
                        Hire 3 additional engineers: <strong style={{ color: 'var(--nova)' }}>$200K cost now</strong>, available in 2 rounds. Protects against Round 4-5 peak load.
                      </div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 13 }}>
                        <input type="checkbox" checked={decisions.hireEngineer} onChange={e => updateDecision('hireEngineer', e.target.checked)} style={{ width: 16, height: 16, accentColor: 'var(--nova)' }} />
                        <span style={{ color: 'rgba(232,244,253,0.8)' }}>Authorize new hire cohort <span style={{ color: 'rgba(255,255,255,0.4)' }}>($200K | available Round {gs.round + 2})</span></span>
                      </label>
                    </div>
                  )}

                  {/* Capacity Projection */}
                  <div className="panel" style={{ padding: 20, marginTop: 16 }}>
                    <div style={{ fontSize: 12, color: 'var(--plasma)', fontFamily: "'Orbitron'", letterSpacing: '0.1em', marginBottom: 14 }}>PROJECTED CAPACITY UTILIZATION</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {[1,2,3,4,5,6,7,8].map(r => {
                        const projected = r === gs.round 
                          ? Math.min(100, 60 + decisions.overtimeLevel * 0.8)
                          : r < gs.round ? gs.capacityUtilization + (Math.random() - 0.5) * 10 
                          : 70 + Math.random() * 15;
                        const color = projected > 95 ? '#ef4444' : projected > 85 ? '#f59e0b' : '#10b981';
                        return (
                          <div key={r} style={{ flex: 1, textAlign: 'center' }}>
                            <div style={{ height: 60, background: 'rgba(255,255,255,0.04)', borderRadius: 4, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden' }}>
                              <div style={{ background: `${color}88`, height: `${projected}%`, transition: 'height 0.5s ease', borderRadius: '3px 3px 0 0', boxShadow: r === gs.round ? `0 0 8px ${color}` : 'none' }} />
                            </div>
                            <div style={{ fontSize: 9, color: r === gs.round ? color : 'rgba(255,255,255,0.3)', marginTop: 4, fontFamily: "'Orbitron'" }}>R{r}</div>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
                      {[{color:'#10b981',label:'<85% (good)'},{color:'#f59e0b',label:'85-95%'},{color:'#ef4444',label:'>95% (danger)'}].map(l => (
                        <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <div style={{ width: 8, height: 8, borderRadius: 2, background: l.color }} />
                          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{l.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SUPPLY TAB */}
              {activeTab === 'supply' && (
                <div>
                  {/* MRP Decision */}
                  <div className="panel" style={{ padding: 20, marginBottom: 16 }}>
                    <div style={{ fontSize: 12, color: 'var(--plasma)', fontFamily: "'Orbitron'", letterSpacing: '0.1em', marginBottom: 4 }}>MRP — COMPONENT PROCUREMENT</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>Order components based on Bill of Materials and lead times</div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {[
                        { id: 'ds301_prop', label: 'DS-301 Propulsion Module', lead: '8 weeks', urgency: gs.round === 1 ? 'critical' : gs.round < 3 ? 'high' : 'late', impact: 'DS-301 launch on time — orders NOW are the only valid window' },
                        { id: 'ds301_thermal', label: 'DS-301 Thermal Tiles', lead: '3 weeks', urgency: gs.round <= 2 ? 'medium' : 'high', impact: 'Required for DS-301 thermal protection system' },
                        { id: 'cs_avionics', label: 'CS Guidance Avionics', lead: '2 weeks', urgency: 'low', impact: 'Standard commercial satellite components' },
                        { id: 'gr_sensors', label: 'GR Scientific Sensor Array', lead: '5 weeks', urgency: gs.round >= 1 && gs.gr201Accepted ? 'high' : 'medium', impact: 'Government Research mission scientific payload' },
                      ].map(comp => (
                        <div key={comp.id} style={{
                          background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: 14,
                          border: `1px solid ${comp.urgency === 'critical' ? 'rgba(239,68,68,0.3)' : comp.urgency === 'high' ? 'rgba(245,158,11,0.2)' : 'rgba(0,212,255,0.1)'}`,
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                            <div>
                              <div style={{ fontSize: 13, color: 'rgba(232,244,253,0.9)', fontWeight: 500 }}>{comp.label}</div>
                              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Lead time: {comp.lead} · {comp.impact}</div>
                            </div>
                            <span className={`badge badge-${comp.urgency === 'critical' ? 'danger' : comp.urgency === 'high' ? 'nova' : comp.urgency === 'late' ? 'muted' : 'plasma'}`} style={{ fontSize: 9, flexShrink: 0 }}>
                              {comp.urgency === 'critical' ? '🚨 CRITICAL' : comp.urgency === 'late' ? 'MISSED WINDOW' : comp.urgency === 'high' ? '⚠ HIGH' : 'NOMINAL'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {gs.round === 1 && (
                      <div style={{ marginTop: 14 }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: 14, background: 'rgba(239,68,68,0.06)', borderRadius: 8, border: '1px solid rgba(239,68,68,0.2)' }}>
                          <input type="checkbox" checked={decisions.mrpOrder} onChange={e => updateDecision('mrpOrder', e.target.checked)} style={{ width: 16, height: 16, accentColor: '#ef4444' }} />
                          <div>
                            <div style={{ fontSize: 13, color: 'rgba(232,244,253,0.9)', fontWeight: 600 }}>🚨 Place DS-301 Propulsion Module order NOW</div>
                            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>8-week lead time. This is your ONLY window for on-time Round 4-5 launch. Delay = $1.5M expediting premium or launch failure.</div>
                          </div>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Supplier Selection */}
                  <div className="panel" style={{ padding: 20, marginBottom: 16 }}>
                    <div style={{ fontSize: 12, color: 'var(--plasma)', fontFamily: "'Orbitron'", letterSpacing: '0.1em', marginBottom: 4 }}>SUPPLIER SELECTION</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>Choose between reliability and cost savings</div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      {[
                        { id: false, label: 'Tier A — Certified Supplier', price: 'Standard cost', defect: '4% defect rate', recall: 'No recall risk', pro: 'Reliable, audit-compliant, predictable', color: '#10b981' },
                        { id: true, label: 'Tier B — Discount Supplier', price: '25% discount', defect: '20% defect rate', recall: 'Guaranteed recall Round 6', pro: 'Short-term savings. High long-term risk.', color: '#ef4444' },
                      ].map(s => (
                        <div key={String(s.id)} onClick={() => updateDecision('tierBSelected', s.id)}
                          className="mission-card" style={{
                            padding: 16, borderRadius: 10, border: `2px solid ${decisions.tierBSelected === s.id ? s.color : 'rgba(255,255,255,0.08)'}`,
                            background: decisions.tierBSelected === s.id ? `${s.color}0d` : 'rgba(255,255,255,0.02)', cursor: 'pointer'
                          }}>
                          <div style={{ fontSize: 13, fontWeight: 600, color: s.color, marginBottom: 8 }}>{s.label}</div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>💰 {s.price}</span>
                            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>⚠️ {s.defect}</span>
                            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>🔔 {s.recall}</span>
                          </div>
                          <div style={{ marginTop: 10, fontSize: 11, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>{s.pro}</div>
                        </div>
                      ))}
                    </div>
                    {decisions.tierBSelected && (
                      <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(239,68,68,0.06)', borderRadius: 8, border: '1px solid rgba(239,68,68,0.2)', fontSize: 12, color: '#ef4444' }}>
                        ⚠️ Tier B selected: Round 6 recall is guaranteed if Tier B avionics are active. Expected total cost of defects across 3+ missions will exceed discount savings.
                      </div>
                    )}
                  </div>

                  {/* Inventory Buffer */}
                  <div className="panel" style={{ padding: 20 }}>
                    <div style={{ fontSize: 12, color: 'var(--plasma)', fontFamily: "'Orbitron'", letterSpacing: '0.1em', marginBottom: 4 }}>SAFETY STOCK MULTIPLIER</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>Buffer inventory vs. holding cost trade-off</div>
                    <input type="range" min={0.5} max={2.5} step={0.1} value={decisions.inventoryBuffer}
                      onChange={e => updateDecision('inventoryBuffer', Number(e.target.value))}
                      className="slider-track" style={{ marginBottom: 10 }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>0.5× (lean)</span>
                      <div style={{ textAlign: 'center' }}>
                        <span className="mono" style={{ fontSize: 18, color: 'var(--plasma)', fontWeight: 700 }}>{decisions.inventoryBuffer}×</span>
                        <div style={{ fontSize: 10, color: decisions.inventoryBuffer < 0.8 ? '#ef4444' : decisions.inventoryBuffer > 1.8 ? '#f59e0b' : '#10b981' }}>
                          {decisions.inventoryBuffer < 0.8 ? 'HIGH STOCKOUT RISK' : decisions.inventoryBuffer > 1.8 ? 'HIGH HOLDING COST' : 'BALANCED'}
                        </div>
                      </div>
                      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>2.5× (heavy)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* QUALITY TAB */}
              {activeTab === 'quality' && (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                    {/* Inspection Hours */}
                    <div className="panel" style={{ padding: 20 }}>
                      <div style={{ fontSize: 12, color: 'var(--plasma)', fontFamily: "'Orbitron'", letterSpacing: '0.1em', marginBottom: 4 }}>INSPECTION INTENSITY</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>% of engineer capacity on inspection</div>
                      <input type="range" min={5} max={50} value={decisions.inspectionHours}
                        onChange={e => updateDecision('inspectionHours', Number(e.target.value))}
                        className="slider-track slider-aurora" style={{ marginBottom: 10 }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>5% (minimal)</span>
                        <span className="mono" style={{ fontSize: 16, color: '#a855f7', fontWeight: 700 }}>{decisions.inspectionHours}%</span>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>50% (thorough)</span>
                      </div>
                      {decisions.inspectionHours < 15 && (
                        <div style={{ marginTop: 10, fontSize: 11, color: '#ef4444', background: 'rgba(239,68,68,0.08)', padding: '6px 10px', borderRadius: 6 }}>
                          Low inspection: defect escape rate elevated. Rework costs in future rounds likely.
                        </div>
                      )}
                    </div>

                    {/* Prevention Budget */}
                    <div className="panel panel-aurora" style={{ padding: 20 }}>
                      <div style={{ fontSize: 12, color: '#a855f7', fontFamily: "'Orbitron'", letterSpacing: '0.1em', marginBottom: 4 }}>PREVENTION SPEND</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>% of quality budget (audit threshold: 12%)</div>
                      <input type="range" min={3} max={40} value={decisions.preventionBudget}
                        onChange={e => updateDecision('preventionBudget', Number(e.target.value))}
                        className="slider-track slider-aurora" style={{ marginBottom: 10 }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>3% (none)</span>
                        <div style={{ textAlign: 'center' }}>
                          <span className="mono" style={{ fontSize: 16, color: decisions.preventionBudget >= 12 ? '#10b981' : '#ef4444', fontWeight: 700 }}>{decisions.preventionBudget}%</span>
                          <div style={{ fontSize: 9, color: decisions.preventionBudget >= 12 ? '#10b981' : '#ef4444' }}>
                            {decisions.preventionBudget >= 12 ? '✓ AUDIT SAFE' : `⚠ ${12 - decisions.preventionBudget}% BELOW THRESHOLD`}
                          </div>
                        </div>
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>40% (max)</span>
                      </div>
                    </div>
                  </div>

                  {/* Cost of Quality Dashboard */}
                  <div className="panel" style={{ padding: 20, marginBottom: 16 }}>
                    <div style={{ fontSize: 12, color: 'var(--plasma)', fontFamily: "'Orbitron'", letterSpacing: '0.1em', marginBottom: 16 }}>COST OF QUALITY — CURRENT PROFILE</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
                      {[
                        { label: 'Prevention', pct: gs.preventionSpend, target: '≥12%', color: '#10b981', icon: '🛡️', desc: 'Training, PM, process improvement' },
                        { label: 'Appraisal', pct: Math.round(decisions.inspectionHours * 0.6), target: '20-30%', color: '#00d4ff', icon: '🔍', desc: 'Inspection, testing, audits' },
                        { label: 'Int. Failure', pct: Math.max(0, 30 - gs.preventionSpend * 1.5), target: 'Minimize', color: '#f59e0b', icon: '🔧', desc: 'Rework, scrap (pre-launch)' },
                        { label: 'Ext. Failure', pct: Math.max(0, 15 - gs.preventionSpend * 0.8), target: 'Zero', color: '#ef4444', icon: '💥', desc: 'In-flight anomalies, penalties' },
                      ].map(q => (
                        <div key={q.label} style={{ textAlign: 'center', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: `1px solid ${q.color}22` }}>
                          <div style={{ fontSize: 20, marginBottom: 6 }}>{q.icon}</div>
                          <div className="mono" style={{ fontSize: 18, fontWeight: 700, color: q.color }}>{q.pct}%</div>
                          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>{q.label}</div>
                          <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>Target: {q.target}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ padding: '10px 14px', background: gs.preventionSpend >= 12 ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)', borderRadius: 8, border: `1px solid ${gs.preventionSpend >= 12 ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`, fontSize: 12, color: 'rgba(232,244,253,0.8)' }}>
                      <strong style={{ color: gs.preventionSpend >= 12 ? '#10b981' : '#ef4444' }}>
                        {gs.preventionSpend >= 12 ? '✓ Prevention threshold met' : '⚠ Below audit threshold'}
                      </strong>
                      {' — '}
                      {gs.preventionSpend >= 12 
                        ? 'GR-201 government audit will pass. Quality systems protecting launch success rates.'
                        : `Emergency compliance in Round 3 costs 3-5× what proactive prevention costs now.`
                      }
                    </div>
                  </div>

                  {/* Lean Initiative */}
                  {!gs.leanInvested && gs.round >= 3 && (
                    <div className="panel panel-aurora" style={{ padding: 20 }}>
                      <div style={{ fontSize: 12, color: '#a855f7', fontFamily: "'Orbitron'", letterSpacing: '0.1em', marginBottom: 8 }}>LEAN IMPROVEMENT INITIATIVE</div>
                      <div style={{ fontSize: 13, color: 'rgba(232,244,253,0.75)', marginBottom: 14, lineHeight: 1.6 }}>
                        Invest in waste reduction now. Benefits begin <strong style={{ color: '#a855f7' }}>2 rounds after investment</strong>. 
                        {gs.round <= 5 ? ` Starting in Round ${gs.round} means benefits from Round ${gs.round + 2}.` : ' Late investment yields minimal benefit in remaining rounds.'}
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 14 }}>
                        {['5S Assembly Bay ($300K)', 'Standard Work Procedures ($200K)', 'Visual Management Board ($150K)'].map(opt => (
                          <div key={opt} style={{ padding: 10, background: 'rgba(168,85,247,0.06)', borderRadius: 8, border: '1px solid rgba(168,85,247,0.15)', fontSize: 11, color: 'rgba(232,244,253,0.7)', textAlign: 'center' }}>{opt}</div>
                        ))}
                      </div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 13 }}>
                        <input type="checkbox" checked={decisions.leanInitiative} onChange={e => updateDecision('leanInitiative', e.target.checked)} style={{ width: 16, height: 16, accentColor: '#a855f7' }} />
                        <span style={{ color: 'rgba(232,244,253,0.8)' }}>Launch Lean initiative this round <span style={{ color: 'rgba(255,255,255,0.4)' }}>($500K total investment)</span></span>
                      </label>
                    </div>
                  )}
                  {gs.leanInvested && (
                    <div className="panel panel-aurora" style={{ padding: 16 }}>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <span style={{ fontSize: 24 }}>📈</span>
                        <div>
                          <div className="orbitron" style={{ fontSize: 11, color: '#a855f7' }}>LEAN INITIATIVE ACTIVE — Round {gs.leanRound}</div>
                          <div style={{ fontSize: 12, color: 'rgba(232,244,253,0.7)', marginTop: 2 }}>Benefits active from Round {gs.leanRound + 2}. Waste Index improving. Engineer efficiency rising.</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* MISSIONS TAB */}
              {activeTab === 'missions' && roundData?.missionChoices && (
                <div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>Mission Acceptance Decisions</div>
                  {roundData.missionChoices.map(mc => {
                    const mt = MISSION_TYPES[mc.type];
                    const accepted = decisions.missionAccept[mc.id];
                    return (
                      <div key={mc.id} className="mission-card" onClick={() => toggleMission(mc.id)}
                        style={{ marginBottom: 16, padding: 20, borderRadius: 12, border: `2px solid ${accepted ? mt.color : 'rgba(255,255,255,0.1)'}`, background: accepted ? `${mt.color}0a` : 'rgba(255,255,255,0.02)', cursor: 'pointer' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                            <span style={{ fontSize: 36 }}>{mt.icon}</span>
                            <div>
                              <div className="orbitron" style={{ fontSize: 16, color: mt.color, fontWeight: 700 }}>{mc.id}</div>
                              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{mt.name}</div>
                            </div>
                          </div>
                          <div style={{
                            width: 28, height: 28, borderRadius: '50%',
                            border: `2px solid ${accepted ? mt.color : 'rgba(255,255,255,0.2)'}`,
                            background: accepted ? mt.color : 'transparent',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'all 0.2s'
                          }}>
                            {accepted && <span style={{ fontSize: 14 }}>✓</span>}
                          </div>
                        </div>
                        <div style={{ fontSize: 13, color: 'rgba(232,244,253,0.8)', marginBottom: 12, lineHeight: 1.6 }}>{mc.label}</div>
                        <div style={{ display: 'flex', gap: 10 }}>
                          <span className={`badge badge-${mc.risk === 'high' ? 'danger' : mc.risk === 'medium' ? 'nova' : 'success'}`}>
                            {mc.risk.toUpperCase()} RISK
                          </span>
                          <span className="badge badge-success">+${mc.revenue}M REVENUE</span>
                          <span className={`badge badge-${accepted ? 'success' : 'muted'}`}>{accepted ? 'ACCEPTED' : 'PENDING DECISION'}</span>
                        </div>
                        
                        {mc.id === 'CS-103' && (
                          <div style={{ marginTop: 14, padding: '10px 14px', background: 'rgba(245,158,11,0.06)', borderRadius: 8, border: '1px solid rgba(245,158,11,0.2)', fontSize: 12, color: 'rgba(232,244,253,0.75)' }}>
                            ⚠️ <strong>Capacity Warning:</strong> CS-103 acceleration requires 40 extra engineer-hours. Your current utilization is {gs.capacityUtilization}%. If accepting, ensure you have capacity headroom in your model before committing.
                          </div>
                        )}
                        {mc.id === 'CS-105' && (
                          <div style={{ marginTop: 14, padding: '10px 14px', background: 'rgba(16,185,129,0.06)', borderRadius: 8, border: '1px solid rgba(16,185,129,0.2)', fontSize: 12, color: 'rgba(232,244,253,0.75)' }}>
                            ✅ <strong>Eligibility:</strong> CS-105 requires spare capacity AND Reputation Score &gt;70. Current reputation: {gs.reputationScore} {gs.reputationScore > 70 ? '✓' : '✗'} · Current capacity: {gs.capacityUtilization}% {gs.capacityUtilization < 85 ? '✓' : '— too high'}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

            </div>{/* end tab content */}

            {/* Submit Button */}
            {!gs.gameOver && (
              <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <button
                  className={`btn ${animating ? 'btn-ghost' : 'btn-plasma'}`}
                  style={{ width: '100%', padding: '16px', borderRadius: 10, fontSize: 13, letterSpacing: '0.12em' }}
                  onClick={submitRound}
                  disabled={animating}
                >
                  {animating ? '⏳ PROCESSING ROUND...' : isBriefing ? '→ BEGIN ROUND 1' : gs.round >= 8 ? '🏁 FINALIZE SIMULATION' : `→ SUBMIT ROUND ${gs.round} DECISIONS`}
                </button>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN — KPI Dashboard */}
          <div>
            <div className="panel" style={{ padding: 20, marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Performance Dashboard</span>
                <span className="mono" style={{ fontSize: 10 }}>R{gs.round}/8</span>
              </div>

              {/* Reputation Ring — hero metric */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
                <ProgressRing value={gs.reputationScore} size={100} strokeWidth={7} color="#a855f7" sublabel="REPUTATION" />
              </div>

              <KpiBar label="On-Time Rate" value={gs.onTimeRate} color="#00d4ff" icon="⏱️" />
              <KpiBar label="Launch Success" value={gs.launchSuccessRate} color="#10b981" icon="🚀" />
              <KpiBar label="Budget Used" value={gs.budgetUtilization} color={gs.budgetUtilization > 90 ? '#ef4444' : '#f59e0b'} icon="💰" />
              <KpiBar label="Capacity Util" value={gs.capacityUtilization} color={gs.capacityUtilization > 90 ? '#ef4444' : gs.capacityUtilization > 80 ? '#f59e0b' : '#00d4ff'} icon="⚡" />
              
              <div style={{ margin: '12px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }} />
              
              <KpiBar label="Inv. Turnover" value={Math.min(100, gs.inventoryTurnover * 12)} max={100} color="#a855f7" icon="📦" />
              <KpiBar label="Cost of Quality" value={Math.min(100, gs.costOfQualityRatio * 2)} color="#f59e0b" icon="🔬" />
              <KpiBar label="Waste Index" value={gs.wasteIndex} color={gs.wasteIndex < 20 ? '#10b981' : gs.wasteIndex < 35 ? '#f59e0b' : '#ef4444'} icon="♻️" />

              {/* Fatigue */}
              <div style={{ marginTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>😫 Fatigue Index</span>
                  <span className="mono" style={{ fontSize: 12, color: gs.fatigueIndex < 20 ? '#10b981' : gs.fatigueIndex < 40 ? '#f59e0b' : '#ef4444', fontWeight: 700 }}>{gs.fatigueIndex}%</span>
                </div>
                <div className="kpi-bar">
                  <div className="kpi-fill" style={{ width: `${gs.fatigueIndex}%`, background: gs.fatigueIndex < 20 ? 'linear-gradient(90deg, #065f46, #10b981)' : gs.fatigueIndex < 40 ? 'linear-gradient(90deg, #92400e, #f59e0b)' : 'linear-gradient(90deg, #7f1d1d, #ef4444)' }} />
                </div>
              </div>
            </div>

            {/* Financials */}
            <div className="panel panel-nova" style={{ padding: 20, marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: 'var(--nova)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>Financials</div>
              {[
                { label: 'Revenue', val: `$${gs.revenue}M`, color: '#10b981' },
                { label: 'Spent', val: `$${gs.spentBudget}M`, color: '#f59e0b' },
                { label: 'Net P&L', val: `${gs.revenue - gs.spentBudget >= 0 ? '+' : ''}$${Math.round(gs.revenue - gs.spentBudget)}M`, color: gs.revenue - gs.spentBudget >= 0 ? '#10b981' : '#ef4444' },
              ].map(f => (
                <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{f.label}</span>
                  <span className="mono" style={{ fontSize: 14, fontWeight: 700, color: f.color }}>{f.val}</span>
                </div>
              ))}
            </div>

            {/* Causal Warning System */}
            {((!gs.ds301Ordered && gs.round >= 2) || gs.fatigueIndex > 40 || gs.preventionSpend < 10) && (
              <div className="panel" style={{ padding: 16, borderColor: 'rgba(239,68,68,0.3)' }}>
                <div style={{ fontSize: 11, color: '#ef4444', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 10 }}>⚠ System Risk Alerts</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {!gs.ds301Ordered && gs.round >= 2 && (
                    <div style={{ fontSize: 11, color: 'rgba(239,68,68,0.9)', padding: '6px 10px', background: 'rgba(239,68,68,0.06)', borderRadius: 6 }}>
                      🔴 DS-301 Propulsion not ordered — launch window in jeopardy
                    </div>
                  )}
                  {gs.fatigueIndex > 40 && (
                    <div style={{ fontSize: 11, color: 'rgba(245,158,11,0.9)', padding: '6px 10px', background: 'rgba(245,158,11,0.06)', borderRadius: 6 }}>
                      🟡 Fatigue critical — quality degradation seeding
                    </div>
                  )}
                  {gs.preventionSpend < 10 && (
                    <div style={{ fontSize: 11, color: 'rgba(239,68,68,0.9)', padding: '6px 10px', background: 'rgba(239,68,68,0.06)', borderRadius: 6 }}>
                      🔴 Prevention spend below audit threshold
                    </div>
                  )}
                  {gs.tierBSelected && gs.round >= 4 && (
                    <div style={{ fontSize: 11, color: 'rgba(245,158,11,0.9)', padding: '6px 10px', background: 'rgba(245,158,11,0.06)', borderRadius: 6 }}>
                      🟡 Tier B recall scheduled for Round 6
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Round History mini */}
            {gs.round > 1 && (
              <div className="panel" style={{ padding: 16, marginTop: 16 }}>
                <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>History</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {gs.roundOutcomes.slice(-4).map((out, i) => (
                    <div key={i} style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', borderLeft: '2px solid rgba(0,212,255,0.2)', paddingLeft: 8 }}>
                      <span className="mono" style={{ color: 'var(--plasma)' }}>R{Math.max(1, gs.round - 3 + i)} </span>
                      {out.events[0]?.msg?.substring(0, 45)}...
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
