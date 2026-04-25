import { useEffect, useRef } from "react";
import { Chart, DoughnutController, ArcElement, Tooltip } from "chart.js";
import { fmtINR } from "../utils/calculator";

Chart.register(DoughnutController, ArcElement, Tooltip);

const COLORS = ["#e85d04", "#f4a261", "#2d6a4f", "#1d3557", "#888888"];

export default function BreakdownChart({ result }) {
  const { rent, food, transport, utilities, misc, totalExpenses } = result;
  const chartRef = useRef(null);
  const instanceRef = useRef(null);

  const items = [
    { name: "Rent", amount: rent },
    { name: "Food & Dining", amount: food },
    { name: "Transport", amount: transport },
    { name: "Utilities", amount: utilities },
    { name: "Misc (Personal)", amount: misc },
  ];

  useEffect(() => {
    if (instanceRef.current) instanceRef.current.destroy();
    if (!chartRef.current) return;
    
    // Slight delay to ensure canvas is painted correctly before chart hooks
    const tm = setTimeout(() => {
      instanceRef.current = new Chart(chartRef.current, {
        type: "doughnut",
        data: {
          labels: items.map((i) => i.name),
          datasets: [
            {
              data: items.map((i) => i.amount),
              backgroundColor: COLORS,
              borderWidth: 0,
              borderColor: "transparent",
              hoverOffset: 10,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          cutout: "70%",
          animation: {
            animateScale: true,
            animateRotate: true
          }
        },
      });
    }, 100);
    return () => {
      clearTimeout(tm);
      instanceRef.current?.destroy();
    };
  }, [result]);

  return (
    <section className="breakdown-section section glass-card">
      <div className="section-title">Monthly Expense Breakdown</div>
      <div className="breakdown-layout">
        <div className="breakdown-bars">
          {items.map((it, idx) => {
            const pct = Math.round((it.amount / totalExpenses) * 100);
            return (
              <div key={it.name} className="breakdown-item">
                <div className="breakdown-row">
                  <div className="breakdown-name">
                    <span className="color-dot" style={{ background: COLORS[idx], boxShadow: `0 0 10px ${COLORS[idx]}88` }} />
                    {it.name}
                  </div>
                  <div className="breakdown-vals">
                    <span className="breakdown-amount">{fmtINR(it.amount)}</span>
                    <span className="breakdown-pct">{pct}%</span>
                  </div>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${pct}%`, background: COLORS[idx], boxShadow: `0 0 10px ${COLORS[idx]}55` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="chart-wrap" style={{ height: 260, position: 'relative' }}>
          <canvas
            ref={chartRef}
            id="pieChart"
            role="img"
            aria-label="Doughnut chart of monthly expense categories"
          >
            Monthly expenses: {items.map((i) => `${i.name} ${fmtINR(i.amount)}`).join(", ")}
          </canvas>
          <div className="chart-center-label">
            <span className="chart-total-label">Total Outflow</span>
            <span className="chart-total-val">{fmtINR(totalExpenses)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
