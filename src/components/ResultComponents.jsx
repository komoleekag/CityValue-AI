import { fmtINR } from "../utils/calculator";
import { CITY_DATA, LOCALITY_LABELS } from "../data/cityData";

// ─── ScoreHero ────────────────────────────────────────────────────────────────
export function ScoreHero({ result }) {
  const { overallScore, cityName, savings, savingsPct, commuteDailyHr } = result;
  const colorClass = overallScore >= 7 ? "score-good" : overallScore >= 5 ? "score-ok" : "score-bad";
  const label = overallScore >= 7 ? "Financially Healthy" : overallScore >= 5 ? "Manageable" : "Financially Stressed";
  const sub =
    savings > 0
      ? `Save ${fmtINR(savings)}/mo (${savingsPct}% of income) — commute costs ${commuteDailyHr}h/day`
      : `Spending exceeds income. Consider a cheaper area or city.`;

  return (
    <div className="score-hero glass-card">
      <div className={`score-circle ${colorClass}`}>
        <span className="score-num">{overallScore}</span>
        <span className="score-label">/10</span>
      </div>
      <div>
        <h2 className="score-verdict">{label} — {cityName}</h2>
        <p className="score-sub">{sub}</p>
      </div>
    </div>
  );
}

// ─── RentIndicator (30% Rule) ────────────────────────────────────────────────
export function RentIndicator({ result }) {
  const { rentRatio } = result;
  
  // Cap at 100 for width
  const renderRatio = Math.min(rentRatio, 100);
  const color = rentRatio > 35 ? "var(--danger)" : rentRatio > 25 ? "var(--warning)" : "var(--success)";
  const label = rentRatio > 35 ? "Severely Rent Burdened" : rentRatio > 25 ? "Caution: Rent is getting high" : "Healthy Rent Ratio";

  return (
    <div className="rent-indicator glass-card" style={{ padding: "1.5rem", marginBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "14px", fontWeight: "600", color: "white" }}>Housing Cost-to-Income Gauge</span>
        <span style={{ fontSize: "13px", fontWeight: "700", color: color, padding: "4px 8px", background: "rgba(255,255,255,0.05)", borderRadius: "6px" }}>{rentRatio}%</span>
      </div>
      
      <div style={{ width: "100%", height: "8px", background: "rgba(255,255,255,0.1)", borderRadius: "10px", overflow: "hidden", position: "relative" }}>
        <div style={{ 
          width: `${renderRatio}%`, 
          height: "100%", 
          background: color, 
          transition: "width 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: `0 0 10px ${color}`
        }} />
        {/* The 30% Benchmark line */}
        <div style={{ position: "absolute", left: "30%", top: "0", height: "100%", width: "2px", background: "rgba(255,255,255,0.5)" }} title="30% Healthy Limit" />
      </div>
      
      <div style={{ fontSize: "12px", color: "var(--text-muted)", display: "flex", justifyContent: "space-between" }}>
        <span>Status: <strong style={{ color }}>{label}</strong></span>
        <span>Ideal Limit: 30%</span>
      </div>
    </div>
  );
}

// ─── MetricsGrid ──────────────────────────────────────────────────────────────
export function MetricsGrid({ result }) {
  const { totalExpenses, savings, savingsPct, commuteDailyHr, freeHrsPerDay, timeOpportunityCost } = result;
  const metrics = [
    { label: "True Monthly Cost", value: fmtINR(totalExpenses), sub: "All expenses", cls: "white" },
    { label: "Actual Savings", value: fmtINR(Math.max(0, savings)), sub: `${Math.max(0, savingsPct)}% of salary`, cls: savings > 0 ? "green" : "red" },
    { label: "Daily Commute", value: `${commuteDailyHr}h`, sub: "Both directions", cls: commuteDailyHr > 2 ? "red" : "orange" },
    { label: "Free Time / Day", value: `${freeHrsPerDay}h`, sub: "After work + commute", cls: freeHrsPerDay > 5 ? "green" : "orange" },
    { label: "Time Cost / Month", value: fmtINR(timeOpportunityCost), sub: "At ₹200/hr", cls: "orange" },
  ];

  return (
    <div className="metrics-grid">
      {metrics.map((m) => (
        <div key={m.label} className="metric-card glass-card">
          <div className="m-label">{m.label}</div>
          <div className={`m-val m-${m.cls}`}>{m.value}</div>
          <div className="m-sub">{m.sub}</div>
        </div>
      ))}
    </div>
  );
}

// ─── CostHeatmap ─────────────────────────────────────────────────────────────
export function CostHeatmap({ result, inputs }) {
  const city = CITY_DATA[inputs.cityKey];
  if (!city) return null;

  const tiers = ["center", "mid", "suburb"];
  const lsIndex = inputs.lifestyleKey === "frugal" ? 0 : inputs.lifestyleKey === "moderate" ? 1 : 2;
  const foodCost = city.food[lsIndex];
  const hourlyRate = inputs.hourlyRate;

  // Calculate heatmap stats for this city
  const heatData = tiers.map((tier, i) => {
    const rent = city.rent[i];
    const timeHrDaily = city.commute[tier] * 2;
    const timeCost = Math.round(timeHrDaily * 22 * hourlyRate);
    const transport = city.metro + city.autoSupplement[i];
    const total = rent + foodCost + transport + timeCost + city.utilities[tier];
    return { tier, label: LOCALITY_LABELS[tier].split(" ")[0] , total, rent, timeCost };
  });

  const maxTotal = Math.max(...heatData.map(d => d.total));
  const minTotal = Math.min(...heatData.map(d => d.total));

  const getColor = (val) => {
    // Normalize mapping from green (cheap) to red (expensive)
    const ratio = (val - minTotal) / (maxTotal - minTotal || 1);
    if (ratio < 0.33) return "rgba(16, 185, 129, 0.4)"; // Green
    if (ratio < 0.66) return "rgba(245, 158, 11, 0.4)"; // Yellow
    return "rgba(239, 68, 68, 0.4)"; // Red
  };

  return (
    <section className="heatmap-section section glass-card">
      <div className="section-title">Micro-Location Cost Heatmap</div>
      <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "1rem" }}>
        Visualizing Total True Cost (Rent + Food + Transport + Hidden Time Opportunity Cost) across {city.name} tiers.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
        {heatData.map(d => (
          <div key={d.tier} style={{
            background: getColor(d.total),
            border: `1px solid ${getColor(d.total).replace("0.4", "0.8")}`,
            borderRadius: "12px",
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            transition: "transform 0.2s"
          }}>
            <h4 style={{ margin: "0 0 10px 0", fontSize: "14px", color: "white" }}>{d.label}</h4>
            <div style={{ fontSize: "20px", fontWeight: "bold", color: "white" }}>{fmtINR(d.total)}</div>
            <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)", marginTop: "8px" }}>
              Rent: {fmtINR(d.rent)} <br/>
              Time: {fmtINR(d.timeCost)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── TimeVisual ───────────────────────────────────────────────────────────────
export function TimeVisual({ result }) {
  const { commuteDailyHr, freeHrsPerDay } = result;
  const commuteBlocks = Math.round(commuteDailyHr);
  const workBlocks = 9;
  const freeBlocks = Math.max(0, 24 - commuteBlocks - workBlocks);

  const hours = Array.from({ length: 24 }, (_, i) => {
    if (i < commuteBlocks) return { type: "commute", emoji: "🚌" };
    if (i < commuteBlocks + workBlocks) return { type: "work", emoji: "💼" };
    return { type: "free", emoji: i >= commuteBlocks + workBlocks + 6 ? "🌙" : "🏠" };
  });

  return (
    <section className="time-section section glass-card">
      <div className="section-title">Your 24 Hours Visualized</div>
      <p className="time-sub">
        Each block = 1 hour. Commute ({commuteDailyHr}h) + Work (9h) + Free ({freeHrsPerDay}h)
      </p>
      <div className="time-grid">
        {hours.map((h, i) => (
          <div key={i} className={`hour-block hour-${h.type}`} title={`Hour ${i + 1}`}>
            {h.emoji}
          </div>
        ))}
      </div>
      <div className="time-legend">
        <span className="legend-item"><span className="legend-dot commute-dot" />Commute ({commuteBlocks}h)</span>
        <span className="legend-item"><span className="legend-dot work-dot" />Work (9h)</span>
        <span className="legend-item"><span className="legend-dot free-dot" />Free ({freeBlocks}h)</span>
      </div>
    </section>
  );
}

// ─── AIInsight ────────────────────────────────────────────────────────────────
export function AIInsight({ insight }) {
  return (
    <div className="insight-box glass-card" style={{ marginBottom: "1.5rem" }}>
      <div className="ai-tag">Dynamic Ai Insight ⚡</div>
      <p>{insight}</p>
    </div>
  );
}

// ─── CityOverview ─────────────────────────────────────────────────────────────
export function CityOverview({ result }) {
  if (!result || !result.overview) return null;
  return (
    <section className="overview-section section glass-card" style={{ padding: "2rem", marginBottom: "2rem", borderLeft: "4px solid var(--accent-primary)" }}>
      <h3 style={{ fontSize: "18px", color: "white", marginBottom: "0.5rem" }}>Living in {result.cityName} — General Overview</h3>
      <p style={{ color: "#cbd5e1", lineHeight: "1.7", fontSize: "15px" }}>{result.overview}</p>
    </section>
  );
}

// ─── VerdictPanel ─────────────────────────────────────────────────────────────
export function VerdictPanel({ verdict, result }) {
  if (!verdict) return null;
  return (
    <section className="verdict-section section glass-card">
      <div className="section-title">Key Recommendations</div>
      <div className="verdict-card" style={{ marginBottom: "1rem" }}>
        <h3 className="verdict-title">{verdict.label}</h3>
        <ul className="verdict-list">
          {verdict.tips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </div>

      <div className="breakeven-box" style={{ background: "rgba(16, 185, 129, 0.05)", padding: "1.5rem", borderRadius: "12px", border: "1px solid rgba(16, 185, 129, 0.2)" }}>
        <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--success)", marginBottom: "0.5rem" }}>
          🚇 Commute Break-Even Analysis
        </div>
        <p style={{ fontSize: "14px", color: "#e2e8f0", lineHeight: "1.6" }}>
          {result.breakevenVerdict}
        </p>
      </div>
    </section>
  );
}
