# 🏙️ Hidden Cost of Living Analyzer — India

> **Rent ≠ actual cost of living.** This tool reveals the *true* monthly cost of living in Indian cities — combining rent, food, commute time, utilities, and lifestyle into a single actionable score.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev)
[![Design](https://img.shields.io/badge/Design-Glassmorphism-purple)](https://reactjs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🔍 The Problem

Most people compare cities by rent alone. But the **real cost of living** includes:

| Hidden Cost | Why It Matters |
|---|---|
| 🚌 Daily commute | 2h/day = 44h/month = 5.5 working days lost |
| 🍽️ Food & dining | Varies 2x between frugal and comfortable lifestyles |
| ⚡ Utilities | Often excluded from rent estimates |
| 🧘 Quality of life | Pollution, nightlife, safety — not just ₹ |

---

## ✨ Features

- **True Cost Score (0–10)** — Weighted by financial health (50%), time cost (30%), quality of life (20%)
- **12 Major Indian Cities** — Mumbai, Delhi/NCR, Bengaluru, Pune, Hyderabad, Chennai, Kolkata, Ahmedabad, Jaipur, Kochi, Coimbatore, Indore
- **Real-Time Reactive Engine** — Updates insights and charts instantly as you type
- **3 Locality Tiers** — City center, mid-city, suburb
- **3 Lifestyle Modes** — Frugal, moderate, comfortable
- **Offline Generative Component** — Dynamic AI insights simulating high-quality financial feedback offline
- **City Comparison Table** — See how all cities rank at your salary level
- **24-Hour Time Visualizer** — See exactly how commute eats your day
- **Opportunity Cost Calculator** — Dynamic hourly-rate time modeling

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/hidden-cost-of-living-india.git
cd hidden-cost-of-living-india

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
# Output in /dist — deploy to Vercel, Netlify, or any static host
```

---

## 🧮 How the Score Works

```
Overall Score (0–10) =
  Financial Score  × 0.50   (based on savings rate)
  + Time Score     × 0.30   (based on free hours/day)
  + Quality Score  × 0.20   (city quality × lifestyle modifier)
```

| Score | Verdict |
|---|---|
| 8–10 | Financially Healthy ✓ |
| 6–7  | Manageable with Planning |
| 4–5  | Tight but Workable |
| 0–3  | Financially Stressed |

---

## 📊 Data Sources

| Data | Source |
|---|---|
| Rent estimates | NoBroker, 99acres (2024 avg) |
| Food costs | Numbeo India city reports |
| Metro/transport | City transport authority fare charts |
| Commute times | Google Maps average peak-hour estimates |
| Wage benchmarks | LinkedIn Salary Insights, NASSCOM |

> All values are estimates. Use as directional guidance, not exact quotes.

---

## 🤖 Dynamic Insight Engine

This project originally connected to an external API format, but was completely re-architected with an **offline generative heuristic simulation engine**. Based on input combinations (e.g. 15%+ savings rates, >3hr commutes, 35% rent blocks), the internal engine procedurally generates natural language insights comparable to an API response—perfectly fast, free, and completely offline.

---

## 🗺️ Roadmap

- [x] Add more cities (Jaipur, Indore, Coimbatore, Kochi)
- [x] "Break-even commute calculator" - Integrate slider for Time Value
- [x] Pure CSS Glassmorphic redesign
- [ ] Historical rent trend charts
- [ ] School/hospital proximity scoring
- [ ] Export to PDF / share link
- [ ] PWA support for mobile

---

## 🤝 Contributing

PRs welcome! Especially for:
- More accurate/updated city data
- Additional cities
- Better commute time data via Maps API

---

## 📄 License

MIT — use freely, credit appreciated.

---

## 👤 Creators

**Tisha Nimje**  
**Komoleeka Gostu**  
**Sahil Jadhav**  

Built as a portfolio project demonstrating a real-time reactive interface for practical personal finance tooling.
