/**
 * Hidden Cost of Living - Core Calculation Engine
 * Combines financial + lifestyle + time cost into a unified score
 */

import { CITY_DATA } from "../data/cityData.js";

const LOCALITY_IDX = { center: 0, mid: 1, suburb: 2 };
const FOOD_IDX = { frugal: 0, moderate: 1, comfortable: 2 };
const WORK_HOURS_PER_DAY = 9; // work + lunch
const WORK_DAYS_PER_MONTH = 22;

/**
 * Calculate the full cost breakdown for a given situation
 */
export function calcCosts(cityKey, localityKey, lifestyleKey, salary, hourlyRate = 200) {
  const d = CITY_DATA[cityKey];
  const li = LOCALITY_IDX[localityKey];
  const fi = FOOD_IDX[lifestyleKey];

  // --- Financial costs ---
  const rent = d.rent[li];
  const food = d.food[fi];
  const transport = d.metro + d.autoSupplement[li];
  const utilities = d.utilities[localityKey];
  const miscPct = 0.04; // 4% of salary for personal care, subscriptions, etc.
  const misc = Math.round(salary * miscPct);
  const totalExpenses = rent + food + transport + utilities + misc;
  const savings = salary - totalExpenses;
  const savingsPct = Math.round((savings / salary) * 100);

  // --- Time costs ---
  const commuteOneWayHr = d.commute[localityKey];
  const commuteDailyHr = commuteOneWayHr * 2;
  const freeHrsPerDay = Math.max(0, 24 - WORK_HOURS_PER_DAY - commuteDailyHr);
  // Monthly commute time cost in hours
  const monthlyCommuteHrs = commuteDailyHr * WORK_DAYS_PER_MONTH;
  // Opportunity cost: dynamically calculated from hourlyRate
  const timeOpportunityCost = Math.round(monthlyCommuteHrs * hourlyRate);

  // --- Break-Even Analysis against City Center ---
  let breakevenVerdict;
  if (localityKey !== "center") {
    const defaultCenterRent = d.rent[LOCALITY_IDX.center];
    const defaultCenterCommuteDaily = d.commute.center * 2;
    const centerOpportunityCost = Math.round((defaultCenterCommuteDaily * WORK_DAYS_PER_MONTH) * hourlyRate);
    
    // Total Cost = Rent + TimeOpportunityCost
    const currentSetupCost = rent + timeOpportunityCost;
    const centerSetupCost = defaultCenterRent + centerOpportunityCost;
    
    if (currentSetupCost > centerSetupCost) {
      breakevenVerdict = `Downgrading rent is costing you more! Moving to City Center would actually save you ₹${(currentSetupCost - centerSetupCost).toLocaleString("en-IN")} overall monthly when factoring time value.`;
    } else {
      breakevenVerdict = `True savings achieved. Comparing your time value, you still save ₹${(centerSetupCost - currentSetupCost).toLocaleString("en-IN")} by living outside the center.`;
    }
  } else {
    breakevenVerdict = `You are optimizing for maximum free time by living in the center.`;
  }

  // --- Scoring (0–10) ---
  // Financial score: based on savings rate (30%+ = 10, 0% = 0)
  const financialScore = Math.max(0, Math.min(10, Math.round(savingsPct / 3)));
  // Time score: based on free hours per day (10+ = 10, 4 = 0)
  const timeScore = Math.max(0, Math.min(10, Math.round((freeHrsPerDay - 4) * (10 / 6))));
  // Quality of life: city quality × lifestyle modifier
  const lifestyleModifier = lifestyleKey === "comfortable" ? 1.1 : lifestyleKey === "frugal" ? 0.9 : 1.0;
  const qualityScore = Math.min(10, Math.round(d.qualityOfLife * lifestyleModifier));
  // Weighted overall score
  const overallScore = Math.min(
    10,
    Math.round(financialScore * 0.50 + timeScore * 0.30 + qualityScore * 0.20)
  );

  return {
    // Inputs
    cityKey,
    cityName: d.name,
    localityKey,
    lifestyleKey,
    salary,
    hourlyRate,
    // Expenses
    rent,
    food,
    transport,
    utilities,
    misc,
    totalExpenses,
    savings,
    savingsPct,
    rentRatio: Math.round((rent / salary) * 100),
    // Time
    commuteDailyHr: Math.round(commuteDailyHr * 10) / 10,
    commuteOneWayHr: Math.round(commuteOneWayHr * 10) / 10,
    freeHrsPerDay: Math.round(freeHrsPerDay * 10) / 10,
    monthlyCommuteHrs: Math.round(monthlyCommuteHrs),
    timeOpportunityCost,
    breakevenVerdict,
    // True total cost including time
    trueTotalCost: totalExpenses + timeOpportunityCost,
    // Scores
    financialScore,
    timeScore,
    qualityScore,
    overallScore,
    // City metadata
    pollution: d.pollution,
    nightlife: d.nightlife,
    avgWage: d.avgMonthlyWage,
    icon: d.icon,
    overview: d.overview,
  };
}

/**
 * Compare current city with all others at same salary/preferences
 */
export function compareAllCities(cityKey, localityKey, lifestyleKey, salary, hourlyRate = 200) {
  return Object.keys(CITY_DATA)
    .map((ck) => {
      const c = calcCosts(ck, localityKey, lifestyleKey, salary, hourlyRate);
      return { ...c, isSelected: ck === cityKey };
    })
    .sort((a, b) => b.overallScore - a.overallScore);
}

/**
 * Generate verdict text based on score and situation
 */
export function getVerdict(result) {
  const { overallScore, savings, savingsPct, commuteDailyHr, rent, salary, cityName, localityKey } = result;

  const verdicts = {
    excellent: "Financially Healthy ✓",
    good: "Manageable with Planning",
    ok: "Tight but Workable",
    bad: "Financially Stressed",
  };

  let label, color;
  if (overallScore >= 8) { label = verdicts.excellent; color = "green"; }
  else if (overallScore >= 6) { label = verdicts.good; color = "amber"; }
  else if (overallScore >= 4) { label = verdicts.ok; color = "orange"; }
  else { label = verdicts.bad; color = "red"; }

  const tips = [];
  if (savings < 0) tips.push(`You're spending ₹${Math.abs(savings).toLocaleString("en-IN")} more than you earn. This is unsustainable.`);
  if (savingsPct < 20 && savings > 0) tips.push(`Your savings rate is ${savingsPct}%. Aim for 20–30% for financial security.`);
  if (rent / salary > 0.3) tips.push(`Rent is ${Math.round(rent / salary * 100)}% of income. Healthy limit is 30%. Consider a cheaper locality.`);
  if (commuteDailyHr > 2) tips.push(`${commuteDailyHr}h daily commute = ${Math.round(commuteDailyHr * 22)} hours lost per month. That's ${Math.round(commuteDailyHr * 22 / 8)} full working days.`);
  if (localityKey === "suburb" && commuteDailyHr > 1.5) tips.push(`Suburb saves you ~₹${(result.rent).toLocaleString("en-IN")} in rent but the commute has hidden health & productivity costs.`);
  if (overallScore >= 7) tips.push(`${cityName} with your setup is a solid choice. Keep expenses below ${Math.round(salary * 0.7).toLocaleString("en-IN")}/month.`);

  return { label, color, tips };
}

/**
 * Format a number as Indian Rupees
 */
export function fmtINR(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}
