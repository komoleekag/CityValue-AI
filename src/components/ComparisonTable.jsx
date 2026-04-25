import { fmtINR } from "../utils/calculator";

export default function ComparisonTable({ comparison }) {
  return (
    <section className="compare-section section glass-card">
      <div className="section-title">How Your City Stacks Up</div>
      <div className="table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th>City</th>
              <th>Rent</th>
              <th>Total Cost</th>
              <th>Savings</th>
              <th>Commute</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((c, i) => (
              <tr key={c.cityKey} className={c.isSelected ? "selected-row" : ""}>
                <td>
                  <span className="city-icon">{c.icon}</span>
                  <strong>{c.cityName}</strong>
                  {i === 0 && <span className="badge badge-good">Best</span>}
                  {c.isSelected && <span className="badge badge-selected">You</span>}
                </td>
                <td>{fmtINR(c.rent)}</td>
                <td>{fmtINR(c.totalExpenses)}</td>
                <td className={c.savings > 0 ? "positive" : "negative"}>
                  {c.savings > 0 ? fmtINR(c.savings) : `−${fmtINR(Math.abs(c.savings))}`}
                </td>
                <td>{c.commuteDailyHr}h/day</td>
                <td>
                  <span className={`score-badge score-${c.overallScore >= 7 ? "good" : c.overallScore >= 5 ? "ok" : "bad"}`}>
                    {c.overallScore}/10
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
