import { CITY_DATA, LOCALITY_LABELS, LIFESTYLE_LABELS } from "../data/cityData";

export default function InputForm({ values, onChange }) {
  const { cityKey, salary, localityKey, lifestyleKey, hourlyRate } = values;

  const handleUpdate = (field, val) => {
    onChange({ ...values, [field]: val });
  };

  const activeMicroLocations = cityKey && CITY_DATA[cityKey].microLocations ? CITY_DATA[cityKey].microLocations[localityKey] : [];

  return (
    <section className="form-section section glass-card fade-in">
      <div className="section-title">Your Situation</div>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="city">Work City</label>
          <select id="city" value={cityKey} onChange={(e) => handleUpdate("cityKey", e.target.value)}>
            <option value="">Select city...</option>
            {Object.entries(CITY_DATA).map(([key, d]) => (
              <option key={key} value={key}>
                {d.icon} {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="salary">Monthly Income (₹)</label>
          <input
            id="salary"
            type="number"
            placeholder="e.g. 80000"
            min={10000}
            max={5000000}
            value={salary}
            onChange={(e) => handleUpdate("salary", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="locality">
            {cityKey ? `Where in ${CITY_DATA[cityKey].name} do you plan to live?` : "Locality Preference"}
          </label>
          <select id="locality" value={localityKey} onChange={(e) => handleUpdate("localityKey", e.target.value)}>
            {Object.entries(LOCALITY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
          
          {/* Micro-Location Intelligence Badges */}
          {activeMicroLocations.length > 0 && (
            <div style={{ marginTop: "10px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {activeMicroLocations.map((loc, idx) => (
                <span key={idx} style={{
                  background: "rgba(139, 92, 246, 0.15)",
                  color: "#c4b5fd",
                  border: "1px solid rgba(139, 92, 246, 0.3)",
                  padding: "4px 8px",
                  borderRadius: "12px",
                  fontSize: "11px",
                  fontWeight: "500",
                  letterSpacing: "0.02em"
                }}>
                  📍 {loc}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="lifestyle">
            {salary ? `Given your ₹${salary} budget, how often will you eat out?` : "Lifestyle Mode"}
          </label>
          <select id="lifestyle" value={lifestyleKey} onChange={(e) => handleUpdate("lifestyleKey", e.target.value)}>
            {Object.entries(LIFESTYLE_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        <div className="form-group" style={{ gridColumn: "1 / -1", marginTop: "10px" }}>
          <label htmlFor="hourlyRate" style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Time Value (Opportunity Cost)</span>
            <span style={{ color: "var(--accent-primary)", fontWeight: "bold" }}>₹{hourlyRate}/hr</span>
          </label>
          <input
            id="hourlyRate"
            type="range"
            min="50"
            max="1500"
            step="50"
            value={hourlyRate}
            onChange={(e) => handleUpdate("hourlyRate", parseInt(e.target.value, 10))}
            style={{ padding: "0", background: "none", border: "none", height: "4px", backgroundColor: "rgba(255,255,255,0.1)", appearance: "auto" }}
          />
          <div style={{ fontSize: "11px", color: "var(--text-darker)", marginTop: "8px" }}>
            How much do you value one hour of your free time?
          </div>
        </div>
      </div>
    </section>
  );
}
