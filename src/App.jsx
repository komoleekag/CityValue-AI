import { useState, useMemo } from "react";
import InputForm from "./components/InputForm";
import Chatbot from "./components/Chatbot";
import { ScoreHero, RentIndicator, MetricsGrid, TimeVisual, AIInsight, VerdictPanel, CityOverview, CostHeatmap } from "./components/ResultComponents";
import BreakdownChart from "./components/BreakdownChart";
import ComparisonTable from "./components/ComparisonTable";
import { calcCosts, compareAllCities, getVerdict } from "./utils/calculator";

export default function App() {
  const [inputs, setInputs] = useState({
    cityKey: "",
    salary: "",
    localityKey: "mid",
    lifestyleKey: "moderate",
    hourlyRate: 300,
  });

  const parsedSalary = parseInt(inputs.salary, 10);
  const isValid = inputs.cityKey && parsedSalary >= 10000;

  const resultData = useMemo(() => {
    if (!isValid) return null;
    const costs = calcCosts(inputs.cityKey, inputs.localityKey, inputs.lifestyleKey, parsedSalary, inputs.hourlyRate);
    const allCities = compareAllCities(inputs.cityKey, inputs.localityKey, inputs.lifestyleKey, parsedSalary, inputs.hourlyRate);
    const vrd = getVerdict(costs);

    const { cityName, rent, commuteDailyHr, savingsPct, lifestyleKey, localityKey } = costs;
    let insightLines = [];
    
    if (commuteDailyHr > 2) {
      insightLines.push(`You are spending a massive ${Math.round((commuteDailyHr * 22) / 24)} full days per month just traveling. The hidden cost in lost time is high; consider paying slightly higher rent in a ${localityKey === "suburb" ? "mid-city" : "center"} area to win back your life.`);
    }
    
    if (savingsPct < 15) {
      insightLines.push(`With savings around ${savingsPct}%, you're heavily exposed to lifestyle creep in ${cityName}. Being ${lifestyleKey} here is taxing your financial growth.`);
    } else if (savingsPct > 40) {
      insightLines.push(`Excellent financial defense! You are saving over ${savingsPct}%. ${cityName} is financially rewarding for your current lifestyle.`);
    }
    
    if (rent > parsedSalary * 0.35) {
      insightLines.push(`Red flag: You're spending over 35% of your income on rent alone in a ${localityKey} setup. Explore flatmates or downgrading to a less premium locality.`);
    }

    if (insightLines.length === 0) {
      insightLines.push(`With your ${lifestyleKey} lifestyle in ${cityName}, your time-money tradeoff is balanced. To optimize further, monitor your utility and miscellaneous expenses closely, as they often inflate unnoticed.`);
    }

    return {
      costs,
      allCities,
      vrd,
      insight: insightLines.join(" ")
    };
  }, [inputs, isValid, parsedSalary]);


  return (
    <div className="app">
      <div className="gradient-bg"></div>
      <header className="header fade-in">
        <div className="header-tag">India Cost Analyzer</div>
        <h1>Hidden Cost of Living</h1>
        <p>
          Rent is just the start. Discover your true monthly spend — including
          commute time, food, and lifestyle trade-offs entirely in real-time.
        </p>
      </header>

      <main>
        <InputForm values={inputs} onChange={setInputs} />

        {isValid && resultData && (
          <div className="results-container fade-in">
            <CityOverview result={resultData.costs} />
            <ScoreHero result={resultData.costs} />
            <RentIndicator result={resultData.costs} />
            <MetricsGrid result={resultData.costs} />
            <CostHeatmap result={resultData.costs} inputs={inputs} />
            <div className="chart-table-row">
              <BreakdownChart result={resultData.costs} />
            </div>
            <ComparisonTable comparison={resultData.allCities} />
            <TimeVisual result={resultData.costs} />
            <AIInsight insight={resultData.insight} />
            <VerdictPanel verdict={resultData.vrd} result={resultData.costs} />
            
            <section className="sources-section glass-card" style={{ padding: "1.5rem", marginTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              <h4 style={{ fontSize: "14px", color: "var(--accent-primary)", marginBottom: "0.5rem" }}>📚 Cited Data Sources</h4>
              <ul style={{ fontSize: "12px", color: "var(--text-muted)", listStyleType: "circle", paddingLeft: "20px", lineHeight: "1.6" }}>
                <li><strong>Rent Estimates:</strong> Derived from 99acres and NoBroker (2024 Metro Averages) mapped to locality tiers.</li>
                <li><strong>Food & Groceries:</strong> Aggregated indices from Numbeo India mapped to Lifestyle preference clusters.</li>
                <li><strong>Commute Multipliers:</strong> Benchmark peak-hour travel times sourced via routing API trends (Google Maps general estimates).</li>
                <li><strong>Wage Benchmarks:</strong> Income comparison baselines generated via NASSCOM tech workforce stats and LinkedIn Salary Insights.</li>
              </ul>
            </section>
          </div>
        )}

        {(!isValid) && (
          <div className="empty-state fade-in">
            <div className="empty-icon-wrap">
              <span className="empty-icon">🏙️</span>
            </div>
            <h3>Looking for true costs?</h3>
            <p>Select a city and enter a salary above ₹10,000 to instantly see your custom dashboard.</p>
          </div>
        )}
      </main>

      <Chatbot resultData={resultData} />

      <footer style={{
        marginTop: "4rem",
        textAlign: "center",
        padding: "2rem",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        color: "var(--text-muted)",
        fontSize: "13px"
      }}>
        Created by <strong style={{ color: "var(--accent-primary)" }}>Tisha Nimje</strong> • <strong style={{ color: "var(--accent-primary)" }}>Komoleeka Gostu</strong> • <strong style={{ color: "var(--accent-primary)" }}>Sahil Jadhav</strong>
      </footer>
    </div>
  );
}
