import { useState, useMemo } from "react";

const EVENTS = [
  "100m", "200m", "400m", "800m", "1600m", "3200m",
  "110m Hurdles", "300m Hurdles", "4x100m Relay", "4x400m Relay",
  "Long Jump", "Triple Jump", "High Jump", "Pole Vault",
  "Shot Put", "Discus", "Javelin"
];

const FIELD_EVENTS = ["Long Jump", "Triple Jump", "High Jump", "Pole Vault", "Shot Put", "Discus", "Javelin"];

const GRADE_THRESHOLDS = {
  "9": {
    "100m":         { track: true,  thresholds: [16.0, 14.5, 13.2, 12.2, 11.5] },
    "200m":         { track: true,  thresholds: [33.0, 30.0, 27.5, 25.5, 23.5] },
    "400m":         { track: true,  thresholds: [76,   68,   62,   57,   53]   },
    "800m":         { track: true,  thresholds: [190,  170,  155,  143,  132]  },
    "1600m":        { track: true,  thresholds: [440,  395,  360,  325,  298]  },
    "3200m":        { track: true,  thresholds: [920,  830,  755,  690,  635]  },
    "110m Hurdles": { track: true,  thresholds: [27,   24,   21,   18.5, 16.5] },
    "300m Hurdles": { track: true,  thresholds: [64,   58,   53,   47,   43]   },
    "4x100m Relay": { track: true,  thresholds: [62,   57,   52,   48,   45]   },
    "4x400m Relay": { track: true,  thresholds: [265,  245,  225,  205,  192]  },
    "Long Jump":    { track: false, thresholds: [108, 132, 156, 180, 204] },
    "Triple Jump":  { track: false, thresholds: [240, 288, 336, 384, 432] },
    "High Jump":    { track: false, thresholds: [51,  57,  63,  67,  71]  },
    "Pole Vault":   { track: false, thresholds: [72,  90,  102, 114, 126] },
    "Shot Put":     { track: false, thresholds: [168, 216, 264, 312, 360] },
    "Discus":       { track: false, thresholds: [420, 540, 660, 780, 900] },
    "Javelin":      { track: false, thresholds: [420, 540, 660, 780, 900] },
  },
  "10": {
    "100m":         { track: true,  thresholds: [15.0, 13.8, 12.8, 11.8, 11.2] },
    "200m":         { track: true,  thresholds: [31.5, 28.5, 26.5, 24.5, 23.0] },
    "400m":         { track: true,  thresholds: [72,   65,   60,   55,   52]   },
    "800m":         { track: true,  thresholds: [180,  162,  150,  138,  127]  },
    "1600m":        { track: true,  thresholds: [420,  378,  343,  312,  285]  },
    "3200m":        { track: true,  thresholds: [880,  792,  722,  662,  610]  },
    "110m Hurdles": { track: true,  thresholds: [26,   23,   20,   17.5, 16.0] },
    "300m Hurdles": { track: true,  thresholds: [61,   55,   50,   45,   41]   },
    "4x100m Relay": { track: true,  thresholds: [60,   55,   50,   46,   44]   },
    "4x400m Relay": { track: true,  thresholds: [255,  235,  215,  198,  186]  },
    "Long Jump":    { track: false, thresholds: [120, 144, 168, 192, 216] },
    "Triple Jump":  { track: false, thresholds: [264, 312, 360, 408, 450] },
    "High Jump":    { track: false, thresholds: [54,  60,  65,  69,  73]  },
    "Pole Vault":   { track: false, thresholds: [81,  96,  108, 120, 132] },
    "Shot Put":     { track: false, thresholds: [192, 240, 288, 336, 384] },
    "Discus":       { track: false, thresholds: [480, 600, 720, 840, 960] },
    "Javelin":      { track: false, thresholds: [480, 600, 720, 840, 960] },
  },
  "11": {
    "100m":         { track: true,  thresholds: [14.5, 13.2, 12.2, 11.5, 11.0] },
    "200m":         { track: true,  thresholds: [30.0, 27.5, 25.5, 23.5, 22.2] },
    "400m":         { track: true,  thresholds: [68,   62,   57,   53,   50]   },
    "800m":         { track: true,  thresholds: [170,  155,  143,  132,  122]  },
    "1600m":        { track: true,  thresholds: [395,  360,  325,  298,  272]  },
    "3200m":        { track: true,  thresholds: [830,  755,  690,  635,  585]  },
    "110m Hurdles": { track: true,  thresholds: [24,   21,   18.5, 16.5, 15.2] },
    "300m Hurdles": { track: true,  thresholds: [58,   53,   47,   43,   40]   },
    "4x100m Relay": { track: true,  thresholds: [58,   53,   48,   45,   43]   },
    "4x400m Relay": { track: true,  thresholds: [245,  225,  205,  192,  180]  },
    "Long Jump":    { track: false, thresholds: [132, 156, 180, 204, 228] },
    "Triple Jump":  { track: false, thresholds: [288, 336, 384, 432, 468] },
    "High Jump":    { track: false, thresholds: [57,  63,  67,  71,  75]  },
    "Pole Vault":   { track: false, thresholds: [90,  102, 114, 126, 138] },
    "Shot Put":     { track: false, thresholds: [216, 264, 312, 360, 408] },
    "Discus":       { track: false, thresholds: [540, 660, 780, 900, 1020] },
    "Javelin":      { track: false, thresholds: [540, 660, 780, 900, 1020] },
  },
  "12": {
    "100m":         { track: true,  thresholds: [14.0, 12.8, 11.8, 11.0, 10.6] },
    "200m":         { track: true,  thresholds: [29.0, 26.5, 24.5, 22.5, 21.5] },
    "400m":         { track: true,  thresholds: [64,   58,   53,   49,   46]   },
    "800m":         { track: true,  thresholds: [160,  145,  132,  122,  113]  },
    "1600m":        { track: true,  thresholds: [375,  338,  305,  278,  255]  },
    "3200m":        { track: true,  thresholds: [790,  715,  650,  598,  550]  },
    "110m Hurdles": { track: true,  thresholds: [23,   20,   17.5, 15.5, 14.4] },
    "300m Hurdles": { track: true,  thresholds: [55,   50,   44,   40,   37]   },
    "4x100m Relay": { track: true,  thresholds: [56,   51,   46,   43,   41]   },
    "4x400m Relay": { track: true,  thresholds: [235,  215,  195,  182,  170]  },
    "Long Jump":    { track: false, thresholds: [144, 168, 192, 216, 240] },
    "Triple Jump":  { track: false, thresholds: [312, 360, 408, 456, 492] },
    "High Jump":    { track: false, thresholds: [60,  66,  70,  74,  78]  },
    "Pole Vault":   { track: false, thresholds: [96,  108, 120, 132, 144] },
    "Shot Put":     { track: false, thresholds: [240, 288, 336, 384, 432] },
    "Discus":       { track: false, thresholds: [600, 720, 840, 960, 1080] },
    "Javelin":      { track: false, thresholds: [600, 720, 840, 960, 1080] },
  },
};

const TIERS = [
  { name: "Bronze",  color: "#cd7f32", glow: "#cd7f3260", icon: "⬡", bg: "rgba(205,127,50,0.10)" },
  { name: "Silver",  color: "#b8c4d0", glow: "#c0c0c055", icon: "⬡", bg: "rgba(192,192,192,0.09)" },
  { name: "Gold",    color: "#ffd700", glow: "#ffd70055", icon: "⬡", bg: "rgba(255,215,0,0.09)"   },
  { name: "Diamond", color: "#b9f2ff", glow: "#00cfff70", icon: "◆", bg: "rgba(0,207,255,0.10)"   },
  { name: "Elite",   color: "#ff6aff", glow: "#ff00ff80", icon: "★", bg: "rgba(255,0,255,0.08)"   },
];

function getTier(event, val, grade = "11") {
  const gradeData = GRADE_THRESHOLDS[grade] || GRADE_THRESHOLDS["11"];
  const config = gradeData[event];
  if (!config || !isFinite(val)) return null;
  const t = config.thresholds;
  if (config.track) {
    if (val <= t[4]) return TIERS[4];
    if (val <= t[3]) return TIERS[3];
    if (val <= t[2]) return TIERS[2];
    if (val <= t[1]) return TIERS[1];
    if (val <= t[0]) return TIERS[0];
  } else {
    if (val >= t[4]) return TIERS[4];
    if (val >= t[3]) return TIERS[3];
    if (val >= t[2]) return TIERS[2];
    if (val >= t[1]) return TIERS[1];
    if (val >= t[0]) return TIERS[0];
  }
  return null;
}

function parseTime(str) {
  str = str.trim();
  if (!str) return Infinity;
  const parts = str.split(":");
  if (parts.length === 2) return parseFloat(parts[0]) * 60 + parseFloat(parts[1]);
  return parseFloat(str);
}

function parseDistance(str) {
  str = str.trim();
  if (!str) return -Infinity;
  const ftIn = str.match(/^(\d+)'(\d+(?:\.\d+)?)"?$/);
  if (ftIn) return parseInt(ftIn[1]) * 12 + parseFloat(ftIn[2]);
  const m = str.match(/^(\d+(?:\.\d+)?)m?$/);
  if (m) return parseFloat(m[1]);
  return parseFloat(str);
}

function formatTime(secs) {
  if (!isFinite(secs) || secs <= 0) return "—";
  if (secs >= 60) {
    const m = Math.floor(secs / 60);
    const s = (secs % 60).toFixed(2).padStart(5, "0");
    return `${m}:${s}`;
  }
  return secs.toFixed(2);
}

function fmtInches(totalIn) {
  const ft = Math.floor(totalIn / 12);
  const inch = Math.round(totalIn % 12);
  return `${ft}'${inch}"`;
}

const MEDAL = ["🥇", "🥈", "🥉"];
const gradeColor = { "9": "#6ee7f7", "10": "#a5f3c4", "11": "#fcd34d", "12": "#f87171" };

function TierBadge({ tier, size = "md" }) {
  if (!tier) return null;
  const pad = size === "sm" ? "2px 7px" : size === "lg" ? "6px 14px" : "4px 10px";
  const fs  = size === "sm" ? 10 : size === "lg" ? 16 : 13;
  return (
    <span style={{
      background: tier.bg, color: tier.color,
      border: `1px solid ${tier.color}55`,
      borderRadius: 20, padding: pad, fontSize: fs, fontWeight: 800,
      letterSpacing: 1, textTransform: "uppercase",
      display: "inline-flex", alignItems: "center", gap: 4,
      boxShadow: `0 0 8px ${tier.glow}`, whiteSpace: "nowrap"
    }}>
      <span>{tier.icon}</span>{tier.name}
    </span>
  );
}

function GradeLabel({ grade }) {
  return (
    <span style={{
      background: gradeColor[grade] + "20",
      color: gradeColor[grade],
      border: `1px solid ${gradeColor[grade]}40`,
      padding: "1px 6px", borderRadius: 4, fontSize: 10, fontWeight: 800,
      marginLeft: 4
    }}>
      {grade}th
    </span>
  );
}

export default function TrackApp() {
  const [athletes, setAthletes] = useState([]);
  const [marks, setMarks]       = useState([]);
  const [activeTab, setActiveTab] = useState("add");
  const [selectedEvent, setSelectedEvent] = useState("100m");
  const [genderFilter, setGenderFilter]   = useState("All");
  const [gradeFilter, setGradeFilter]     = useState("All");
  const [tiersGradeView, setTiersGradeView] = useState("11");
  const [nextId, setNextId] = useState(1);

  const [aName,   setAName]   = useState("");
  const [aGrade,  setAGrade]  = useState("9");
  const [aGender, setAGender] = useState("M");
  const [aError,  setAError]  = useState("");

  const [mAthleteId, setMAthleteId] = useState("");
  const [mEvent,     setMEvent]     = useState("100m");
  const [mMark,      setMMark]      = useState("");
  const [mMeet,      setMMeet]      = useState("");
  const [mDate,      setMDate]      = useState("");
  const [mError,     setMError]     = useState("");
  const [mSuccess,   setMSuccess]   = useState("");

  const isField = FIELD_EVENTS.includes(selectedEvent);

  const rankings = useMemo(() => {
    const eventMarks = marks.filter(m => m.event === selectedEvent);
    const best = {};
    eventMarks.forEach(m => {
      const val = FIELD_EVENTS.includes(m.event) ? parseDistance(m.mark) : parseTime(m.mark);
      if (!best[m.athleteId] || (FIELD_EVENTS.includes(m.event) ? val > best[m.athleteId].val : val < best[m.athleteId].val))
        best[m.athleteId] = { ...m, val };
    });
    const filtered = Object.values(best).filter(m => {
      const a = athletes.find(a => a.id === m.athleteId);
      return a
        && (genderFilter === "All" || a.gender === genderFilter)
        && (gradeFilter === "All" || a.grade === gradeFilter);
    });
    return filtered
      .sort((a, b) => isField ? b.val - a.val : a.val - b.val)
      .map((m, i) => {
        const athlete = athletes.find(a => a.id === m.athleteId);
        return { ...m, rank: i + 1, athlete, tier: getTier(m.event, m.val, athlete?.grade) };
      });
  }, [marks, selectedEvent, isField, genderFilter, gradeFilter, athletes]);

  const athleteStats = useMemo(() => {
    return athletes.map(a => {
      const myMarks = marks.filter(m => m.athleteId === a.id);
      const events = [...new Set(myMarks.map(m => m.event))];
      const tc = { Bronze: 0, Silver: 0, Gold: 0, Diamond: 0, Elite: 0 };
      myMarks.forEach(m => {
        const isF = FIELD_EVENTS.includes(m.event);
        const val = isF ? parseDistance(m.mark) : parseTime(m.mark);
        const t = getTier(m.event, val, a.grade);
        if (t) tc[t.name]++;
      });
      const bestTier = ["Elite","Diamond","Gold","Silver","Bronze"].find(t => tc[t] > 0);
      return { ...a, markCount: myMarks.length, events, tierCounts: tc, bestTier };
    });
  }, [athletes, marks]);

  function addAthlete() {
    if (!aName.trim()) { setAError("Please enter a name."); return; }
    if (athletes.find(a => a.name.toLowerCase() === aName.trim().toLowerCase())) {
      setAError("An athlete with that name already exists."); return;
    }
    setAthletes(p => [...p, { id: nextId, name: aName.trim(), grade: aGrade, gender: aGender }]);
    setNextId(n => n + 1);
    setAName(""); setAError("");
  }

  function addMark() {
    if (!mAthleteId) { setMError("Select an athlete."); return; }
    if (!mMark.trim()) { setMError("Enter a mark."); return; }
    const isF = FIELD_EVENTS.includes(mEvent);
    const val = isF ? parseDistance(mMark) : parseTime(mMark);
    if (!isFinite(val) || val <= 0) { setMError("Invalid mark format. Try 10.82, 1:58.44, or 21'3\""); return; }
    const athlete = athletes.find(a => a.id === parseInt(mAthleteId));
    const tier = getTier(mEvent, val, athlete?.grade);
    setMarks(p => [...p, { id: nextId, athleteId: parseInt(mAthleteId), event: mEvent, mark: mMark.trim(), meet: mMeet.trim(), date: mDate }]);
    setNextId(n => n + 1);
    setMMark(""); setMMeet(""); setMDate(""); setMError("");
    setMSuccess(tier ? `✓ Logged! ${tier.icon} ${tier.name} tier achieved!` : "✓ Mark logged!");
    setTimeout(() => setMSuccess(""), 3000);
  }

  function removeAthlete(id) {
    setAthletes(p => p.filter(a => a.id !== id));
    setMarks(p => p.filter(m => m.athleteId !== id));
  }

  function removeMark(id) {
    setMarks(p => p.filter(m => m.id !== id));
  }

  const inp = {
    background: "#07091a", border: "1px solid #1e2a5e", color: "#e8eaf6",
    padding: "10px 12px", borderRadius: 6, fontSize: 15,
    fontFamily: "'Barlow Condensed', sans-serif", boxSizing: "border-box",
    outline: "none", width: "100%"
  };
  const lbl = {
    fontSize: 11, color: "#3a4a7a", fontWeight: 700,
    letterSpacing: 1.5, display: "block", marginBottom: 5, textTransform: "uppercase"
  };
  const btnPrimary = {
    background: "#1a3a8e", color: "#8ab4ff", border: "1px solid #2a5abe",
    padding: "11px 20px", borderRadius: 6, fontWeight: 800, fontSize: 13,
    letterSpacing: 1, cursor: "pointer", fontFamily: "'Barlow Condensed', sans-serif",
    textTransform: "uppercase", whiteSpace: "nowrap"
  };

  const tabs = [
    { id: "add",      label: "➕ Add Data"   },
    { id: "rankings", label: "🏆 Rankings"   },
    { id: "athletes", label: "👤 Roster"     },
    { id: "tiers",    label: "◆ Tiers"       },
    { id: "log",      label: "📋 Log"        },
  ];

  const selectedAthlete = athletes.find(a => a.id === parseInt(mAthleteId));

  return (
    <div style={{ minHeight: "100vh", background: "#07091a", fontFamily: "'Barlow Condensed', sans-serif", color: "#e8eaf6", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Barlow:wght@400;500&display=swap" rel="stylesheet" />
      <div style={{ background: "linear-gradient(180deg,#0f1530 0%,#07091a 100%)", borderBottom: "1px solid #1a2550", padding: "0 20px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0", borderBottom: "1px solid #0f1520" }}>
            <div style={{ background: "#0d1a40", border: "1px solid #1e3060", borderRadius: 6, padding: "3px 14px", fontSize: 11, fontWeight: 800, letterSpacing: 2, color: "#5a8ad8", textTransform: "uppercase" }}>
              🐾 Mahopac Indians · Track &amp; Field · 2025
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 54 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#0d1a40", border: "2px solid #1e3a80", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🏃</div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", color: "#c8d8f8", lineHeight: 1 }}>TrackBoard</div>
                <div style={{ fontSize: 10, color: "#2a3a6a", letterSpacing: 2, fontFamily: "'Barlow', sans-serif", textTransform: "uppercase" }}>Mahopac High School</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 3, flexWrap: "wrap", justifyContent: "flex-end" }}>
              {tabs.map(t => (
                <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
                  background: activeTab === t.id ? "#0f1e50" : "transparent",
                  color: activeTab === t.id ? "#6a9fd8" : "#2a3a6a",
                  border: `1px solid ${activeTab === t.id ? "#1e3a80" : "transparent"}`,
                  padding: "7px 12px", fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 800, fontSize: 11, letterSpacing: 1, textTransform: "uppercase",
                  cursor: "pointer", borderRadius: 6, transition: "all 0.15s"
                }}>{t.label}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "28px 20px" }}>
        {activeTab === "add" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div style={{ background: "#0b0e22", border: "1px solid #1a2550", borderRadius: 12, padding: 24 }}>
              <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: 2, textTransform: "uppercase", color: "#6a9fd8", marginBottom: 4 }}>Add Athlete</div>
              <div style={{ fontSize: 12, color: "#1e2a5e", fontFamily: "'Barlow', sans-serif", marginBottom: 20 }}>Register a new athlete to the Mahopac roster.</div>
              <div style={{ marginBottom: 14 }}>
                <label style={lbl}>Full Name</label>
                <input value={aName} onChange={e => { setAName(e.target.value); setAError(""); }} onKeyDown={e => e.key === "Enter" && addAthlete()} placeholder="e.g. Marcus Webb" style={inp} />
              </div>
              <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                <div style={{ flex: 1 }}>
                  <label style={lbl}>Grade</label>
                  <select value={aGrade} onChange={e => setAGrade(e.target.value)} style={inp}>
                    {["9","10","11","12"].map(g => <option key={g} value={g}>{g}th Grade</option>)}
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={lbl}>Gender</label>
                  <select value={aGender} onChange={e => setAGender(e.target.value)} style={inp}>
                    <option value="M">Boys</option>
                    <option value="F">Girls</option>
                  </select>
                </div>
              </div>
              {aError && <div style={{ background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.3)", borderRadius: 6, padding: "8px 12px", fontSize: 12, color: "#ff8080", marginBottom: 12, fontFamily: "'Barlow', sans-serif" }}>⚠ {aError}</div>}
              <button onClick={addAthlete} style={{ ...btnPrimary, width: "100%" }}>+ Add to Roster</button>
              {athletes.length > 0 && (
                <div style={{ marginTop: 20, borderTop: "1px solid #111828", paddingTop: 16 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: "#1e2a5e", textTransform: "uppercase", marginBottom: 10 }}>Current Roster ({athletes.length})</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 220, overflowY: "auto" }}>
                    {athletes.map(a => (
                      <div key={a.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0d1020", borderRadius: 6, padding: "8px 12px" }}>
                        <div>
                          <span style={{ fontSize: 14, fontWeight: 800, color: "#c8d8f8" }}>{a.name}</span>
                          <span style={{ fontSize: 11, color: "#2a3a6a", marginLeft: 8, fontFamily: "'Barlow', sans-serif" }}>{a.gender === "M" ? "Boys" : "Girls"} ·</span>
                          <GradeLabel grade={a.grade} />
                        </div>
                        <button onClick={() => removeAthlete(a.id)} style={{ background: "none", border: "none", color: "#2a3a6a", cursor: "pointer", fontSize: 14, padding: "0 4px" }}>✕</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div style={{ background: "#0b0e22", border: "1px solid #1a2550", borderRadius: 12, padding: 24 }}>
              <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: 2, textTransform: "uppercase", color: "#6a9fd8", marginBottom: 4 }}>Log a Mark</div>
              <div style={{ fontSize: 12, color: "#1e2a5e", fontFamily: "'Barlow', sans-serif", marginBottom: 20 }}>Tier is awarded based on the athlete's grade level.</div>
              <div style={{ marginBottom: 14 }}>
                <label style={lbl}>Athlete</label>
                {athletes.length === 0 ? (
                  <div style={{ ...inp, color: "#2a3a6a", fontFamily: "'Barlow', sans-serif", fontSize: 13, display: "flex", alignItems: "center" }}>Add an athlete first →</div>
                ) : (
                  <select value={mAthleteId} onChange={e => { setMAthleteId(e.target.value); setMError(""); }} style={inp}>
                    <option value="">Select athlete...</option>
                    {athletes.map(a => <option key={a.id} value={a.id}>{a.name} ({a.gender === "M" ? "Boys" : "Girls"}, {a.grade}th)</option>)}
                  </select>
                )}
              </div>
              {selectedAthlete && (
                <div style={{ marginBottom: 14, background: "#0d1020", borderRadius: 6, padding: "8px 12px", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 11, color: "#2a3a6a", fontFamily: "'Barlow', sans-serif" }}>Using</span>
                  <GradeLabel grade={selectedAthlete.grade} />
                  <span style={{ fontSize: 11, color: "#2a3a6a", fontFamily: "'Barlow', sans-serif" }}>grade standards</span>
                </div>
              )}
              <div style={{ marginBottom: 14 }}>
                <label style={lbl}>Event</label>
                <select value={mEvent} onChange={e => setMEvent(e.target.value)} style={inp}>
                  {EVENTS.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={lbl}>Mark <span style={{ fontSize: 10, color: "#2a3a6a", marginLeft: 6, letterSpacing: 0, textTransform: "none", fontWeight: 400, fontFamily: "'Barlow', sans-serif" }}>{FIELD_EVENTS.includes(mEvent) ? "e.g. 21'3\"" : "e.g. 10.82 or 1:58.44"}</span></label>
                <input value={mMark} onChange={e => { setMMark(e.target.value); setMError(""); }} onKeyDown={e => e.key === "Enter" && addMark()} placeholder={FIELD_EVENTS.includes(mEvent) ? "21'3\"" : "10.82"} style={inp} />
              </div>
              <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                <div style={{ flex: 1 }}>
                  <label style={lbl}>Meet <span style={{ color: "#1a2040", fontWeight: 400, textTransform: "none" }}>(optional)</span></label>
                  <input value={mMeet} onChange={e => setMMeet(e.target.value)} placeholder="Invitational" style={inp} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={lbl}>Date <span style={{ color: "#1a2040", fontWeight: 400, textTransform: "none" }}>(optional)</span></label>
                  <input type="date" value={mDate} onChange={e => setMDate(e.target.value)} style={inp} />
                </div>
              </div>
              {mError && <div style={{ background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.3)", borderRadius: 6, padding: "8px 12px", fontSize: 12, color: "#ff8080", marginBottom: 12, fontFamily: "'Barlow', sans-serif" }}>⚠ {mError}</div>}
              {mSuccess && <div style={{ background: "rgba(80,255,160,0.08)", border: "1px solid rgba(80,255,160,0.25)", borderRadius: 6, padding: "8px 12px", fontSize: 13, color: "#50ffa0", marginBottom: 12, fontWeight: 700 }}>{mSuccess}</div>}
              <button onClick={addMark} style={{ ...btnPrimary, width: "100%" }}>✓ Log Mark</button>
              {mMark.trim() && mEvent && (() => {
                const isF = FIELD_EVENTS.includes(mEvent);
                const val = isF ? parseDistance(mMark) : parseTime(mMark);
                const tier = getTier(mEvent, val, selectedAthlete?.grade);
                return isFinite(val) && val > 0 ? (
                  <div style={{ marginTop: 14, background: tier ? tier.bg : "#0d1020", border: `1px solid ${tier ? tier.color + "44" : "#111828"}`, borderRadius: 8, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontSize: 11, color: "#2a3a6a", fontFamily: "'Barlow', sans-serif" }}>This mark earns:</div>
                    {tier ? <TierBadge tier={tier} size="md" /> : <span style={{ fontSize: 12, color: "#2a3a6a", fontStyle: "italic" }}>No tier yet</span>}
                  </div>
                ) : null;
              })()}
            </div>
          </div>
        )}

        {activeTab === "rankings" && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
              <select value={selectedEvent} onChange={e => setSelectedEvent(e.target.value)} style={{ ...inp, flex: 1, minWidth: 150, fontWeight: 800, fontSize: 16 }}>
                {EVENTS.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
              {["All","M","F"].map(g => (
                <button key={g} onClick={() => setGenderFilter(g)} style={{ background: genderFilter === g ? "#0f1e50" : "transparent", color: genderFilter === g ? "#6a9fd8" : "#2a3a6a", border: `1px solid ${genderFilter === g ? "#1e3a80" : "#111828"}`, padding: "10px 14px", borderRadius: 6, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 12, cursor: "pointer" }}>{g === "All" ? "ALL" : g === "M" ? "BOYS" : "GIRLS"}</button>
              ))}
              {["All","9","10","11","12"].map(g => (
                <button key={g} onClick={() => setGradeFilter(g)} style={{ background: gradeFilter === g ? (g !== "All" ? gradeColor[g] + "30" : "#0f1e50") : "transparent", color: gradeFilter === g ? (g !== "All" ? gradeColor[g] : "#6a9fd8") : "#2a3a6a", border: `1px solid ${gradeFilter === g ? (g !== "All" ? gradeColor[g] + "60" : "#1e3a80") : "#111828"}`, padding: "10px 14px", borderRadius: 6, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 12, cursor: "pointer" }}>{g === "All" ? "ALL GR" : `${g}TH`}</button>
              ))}
            </div>
            <div style={{ marginBottom: 14, background: "#0b0e22", border: "1px solid #111828", borderRadius: 8, padding: "10px 16px", fontSize: 12, color: "#2a4a7a", fontFamily: "'Barlow', sans-serif" }}>
              ℹ️ Tiers are evaluated against each athlete's grade-level standards.
            </div>
            {rankings.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px", color: "#1a2550" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>🏁</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#2a3a6a" }}>No marks for this event yet</div>
                <button onClick={() => setActiveTab("add")} style={{ ...btnPrimary, marginTop: 16 }}>➕ Add Data</button>
              </div>
            ) : (
              <div style={{ background: "#0b0e22", borderRadius: 12, overflow: "hidden", border: "1px solid #111828" }}>
                <div style={{ display: "grid", gridTemplateColumns: "50px 1fr 120px 90px 130px 110px", padding: "9px 18px", background: "#07091a", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: "#1e2a5e", textTransform: "uppercase", borderBottom: "1px solid #0f1520" }}>
                  <span>#</span><span>ATHLETE</span><span>TIER</span><span style={{textAlign:"right"}}>GRADE</span><span style={{textAlign:"right"}}>MARK</span><span style={{textAlign:"right"}}>MEET</span>
                </div>
                {rankings.map((r, i) => (
                  <div key={r.id} style={{ display: "grid", gridTemplateColumns: "50px 1fr 120px 90px 130px 110px", padding: "13px 18px", alignItems: "center", borderBottom: i < rankings.length - 1 ? "1px solid #0c1020" : "none", background: r.tier ? r.tier.bg : "transparent" }}>
                    <div style={{ fontSize: i < 3 ? 20 : 14, fontWeight: 900, color: i < 3 ? ["#ffd700","#c0c0c0","#cd7f32"][i] : "#1e2a5e" }}>{i < 3 ? MEDAL[i] : `#${r.rank}`}</div>
                    <div>
                      <div style={{ fontSize: 19, fontWeight: 900, color: r.tier ? r.tier.color : "#c8d8f8", textShadow: r.tier ? `0 0 14px ${r.tier.glow}` : "none" }}>{r.athlete?.name}</div>
                      <div style={{ fontSize: 10, color: "#1e2a5e", fontFamily: "'Barlow', sans-serif" }}>{r.athlete?.gender === "M" ? "Boys" : "Girls"}</div>
                    </div>
                    <div><TierBadge tier={r.tier} size="sm" /></div>
                    <div style={{ textAlign: "right" }}><span style={{ background: gradeColor[r.athlete?.grade] + "20", color: gradeColor[r.athlete?.grade], border: `1px solid ${gradeColor[r.athlete?.grade]}40`, padding: "2px 8px", borderRadius: 4, fontSize: 12, fontWeight: 800 }}>{r.athlete?.grade}th</span></div>
                    <div style={{ textAlign: "right", fontSize: 22, fontWeight: 900, letterSpacing: 1, color: r.tier ? r.tier.color : "#8ab4ff", textShadow: r.tier ? `0 0 18px ${r.tier.glow}` : "none" }}>{isField ? r.mark : formatTime(r.val)}</div>
                    <div style={{ textAlign: "right", fontSize: 11, color: "#1e2a5e", fontFamily: "'Barlow', sans-serif" }}>{r.meet || "—"}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "athletes" && (
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, textTransform: "uppercase", color: "#c8d8f8", marginBottom: 20 }}>Roster <span style={{ color: "#1e2a5e", fontSize: 16 }}>— {athletes.length} athletes</span></div>
            {athletes.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>👤</div>
                <div style={{ fontSize: 17, fontWeight: 700, color: "#2a3a6a" }}>No athletes yet</div>
                <button onClick={() => setActiveTab("add")} style={{ ...btnPrimary, marginTop: 16 }}>➕ Add Athletes</button>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
                {athleteStats.map(a => {
                  const topTier = a.bestTier ? TIERS.find(t => t.name === a.bestTier) : null;
                  return (
                    <div key={a.id} style={{ background: topTier ? topTier.bg : "#0b0e22", border: `1px solid ${topTier ? topTier.color + "44" : "#111828"}`, borderRadius: 10, padding: "18px 20px", boxShadow: topTier ? `0 0 18px ${topTier.glow}` : "none", position: "relative" }}>
                      <button onClick={() => removeAthlete(a.id)} style={{ position: "absolute", top: 12, right: 12, background: "none", border: "none", color: "#1e2a5e", cursor: "pointer", fontSize: 14 }}>✕</button>
                      <div style={{ marginBottom: 10 }}>
                        <div style={{ fontSize: 20, fontWeight: 900, color: topTier ? topTier.color : "#c8d8f8", textShadow: topTier ? `0 0 12px ${topTier.glow}` : "none", paddingRight: 24 }}>{a.name}</div>
                        <div style={{ fontSize: 11, color: "#1e2a5e", fontFamily: "'Barlow', sans-serif", display: "flex", alignItems: "center", gap: 4 }}>{a.gender === "M" ? "Boys" : "Girls"} · <GradeLabel grade={a.grade} /></div>
                      </div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12, minHeight: 26 }}>
                        {TIERS.map(t => a.tierCounts[t.name] > 0 && <span key={t.name} style={{ background: t.bg, color: t.color, border: `1px solid ${t.color}44`, padding: "2px 9px", borderRadius: 20, fontSize: 11, fontWeight: 800, boxShadow: `0 0 6px ${t.glow}` }}>{t.icon} {t.name} ×{a.tierCounts[t.name]}</span>)}
                        {!a.bestTier && <span style={{ color: "#1e2a5e", fontSize: 12, fontFamily: "'Barlow', sans-serif" }}>No tier marks yet</span>}
                      </div>
                      <div style={{ display: "flex", gap: 18, marginBottom: 10 }}>
                        <div><div style={{ fontSize: 22, fontWeight: 900, color: "#4a7aaa" }}>{a.markCount}</div><div style={{ fontSize: 10, color: "#1e2a5e", letterSpacing: 1, textTransform: "uppercase" }}>Marks</div></div>
                        <div><div style={{ fontSize: 22, fontWeight: 900, color: "#4a7aaa" }}>{a.events.length}</div><div style={{ fontSize: 10, color: "#1e2a5e", letterSpacing: 1, textTransform: "uppercase" }}>Events</div></div>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                        {a.events.map(ev => <span key={ev} style={{ background: "#0d1020", color: "#2a4a7a", border: "1px solid #111828", padding: "3px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600 }}>{ev}</span>)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === "tiers" && (
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, textTransform: "uppercase", color: "#c8d8f8", marginBottom: 4 }}>Performance Tiers</div>
            <div style={{ fontSize: 14, color: "#2a3a6a", fontFamily: "'Barlow', sans-serif", marginBottom: 16 }}>Standards adjust by grade — 9th graders have more attainable thresholds, 12th graders face varsity-level benchmarks.</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 20, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 11, color: "#2a3a6a", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>View standards for:</span>
              {["9","10","11","12"].map(g => (
                <button key={g} onClick={() => setTiersGradeView(g)} style={{ background: tiersGradeView === g ? gradeColor[g] + "30" : "transparent", color: tiersGradeView === g ? gradeColor[g] : "#2a3a6a", border: `1px solid ${tiersGradeView === g ? gradeColor[g] + "60" : "#111828"}`, padding: "8px 14px", borderRadius: 6, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 13, cursor: "pointer" }}>{g}th Grade</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
              {TIERS.map((t, i) => (
                <div key={t.name} style={{ background: t.bg, border: `1px solid ${t.color}55`, borderRadius: 10, padding: "14px 18px", flex: 1, minWidth: 100, textAlign: "center", boxShadow: `0 0 16px ${t.glow}` }}>
                  <div style={{ fontSize: 24, color: t.color, marginBottom: 3 }}>{t.icon}</div>
                  <div style={{ fontSize: 17, fontWeight: 900, color: t.color, letterSpacing: 1 }}>{t.name}</div>
                  <div style={{ fontSize: 10, color: t.color + "99", marginTop: 2, fontFamily: "'Barlow', sans-serif" }}>Tier {i + 1}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {EVENTS.map(ev => {
                const cfg = GRADE_THRESHOLDS[tiersGradeView][ev];
                if (!cfg) return null;
                const isF = FIELD_EVENTS.includes(ev);
                const fmt = v => isF ? fmtInches(v) : formatTime(v);
                return (
                  <div key={ev} style={{ background: "#0b0e22", border: "1px solid #111828", borderRadius: 8, padding: "11px 16px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: "#4a7aaa", minWidth: 130 }}>{ev}</div>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                      {TIERS.map((t, i) => (
                        <span key={t.name} style={{ background: t.bg, color: t.color, border: `1px solid ${t.color}44`, padding: "3px 9px", borderRadius: 20, fontSize: 11, fontWeight: 800, display: "inline-flex", alignItems: "center", gap: 3 }}>{t.icon} {t.name}: {fmt(cfg.thresholds[i])}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "log" && (
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, textTransform: "uppercase", color: "#c8d8f8", marginBottom: 20 }}>Mark Log <span style={{ color: "#1e2a5e", fontSize: 16 }}>— {marks.length} entries</span></div>
            {marks.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
                <div style={{ fontSize: 17, fontWeight: 700, color: "#2a3a6a" }}>No marks logged yet</div>
                <button onClick={() => setActiveTab("add")} style={{ ...btnPrimary, marginTop: 16 }}>➕ Log a Mark</button>
              </div>
            ) : (
              <div style={{ background: "#0b0e22", borderRadius: 12, overflow: "hidden", border: "1px solid #111828" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 110px 80px 100px 110px 100px 36px", padding: "9px 18px", background: "#07091a", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: "#1e2a5e", textTransform: "uppercase", borderBottom: "1px solid #0c1020" }}>
                  <span>ATHLETE</span><span>EVENT</span><span style={{textAlign:"right"}}>MARK</span><span>TIER</span><span>MEET</span><span>DATE</span><span></span>
                </div>
                {[...marks].reverse().map((m, i) => {
                  const athlete = athletes.find(a => a.id === m.athleteId);
                  const isF = FIELD_EVENTS.includes(m.event);
                  const val = isF ? parseDistance(m.mark) : parseTime(m.mark);
                  const tier = getTier(m.event, val, athlete?.grade);
                  return (
                    <div key={m.id} style={{ display: "grid", gridTemplateColumns: "1fr 110px 80px 100px 110px 100px 36px", padding: "12px 18px", alignItems: "center", borderBottom: i < marks.length - 1 ? "1px solid #0b0e1a" : "none", background: tier ? tier.bg : "transparent" }}>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 900, color: tier ? tier.color : "#c8d8f8" }}>{athlete?.name || "?"}</div>
                        {athlete && <GradeLabel grade={athlete.grade} />}
                      </div>
                      <div style={{ fontSize: 12, color: "#2a4a7a", fontWeight: 700 }}>{m.event}</div>
                      <div style={{ textAlign: "right", fontSize: 16, fontWeight: 900, color: tier ? tier.color : "#8ab4ff" }}>{m.mark}</div>
                      <div><TierBadge tier={tier} size="sm" /></div>
                      <div style={{ fontSize: 11, color: "#1e2a5e", fontFamily: "'Barlow', sans-serif" }}>{m.meet || "—"}</div>
                      <div style={{ fontSize: 11, color: "#1a2040", fontFamily: "'Barlow', sans-serif" }}>{m.date || "—"}</div>
                      <button onClick={() => removeMark(m.id)} style={{ background: "none", border: "none", color: "#1e2a5e", cursor: "pointer", fontSize: 13 }}>✕</button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}