export const ROLES = ["CM", "DyCM", "Chief Secretary", "MLA", "District Collector", "Analyst"];

export const TIME_RANGE_OPTIONS = ["Today", "Last 7 days", "Last 30 days", "FY to date", "Custom"];

export const SCHEME_CATEGORIES = ["All Schemes", "Urban", "Rural", "Infrastructure", "Housing", "Sports", "Others"];

export const AI_INSIGHT_MESSAGES = [
  "AI predicts fund shortfall in 5 districts in the next 60 days; consider reallocation from low-utilization districts.",
  "Delay probability is highest for urban road projects in Nashik and Pune divisions; 60% of flagged works share contractor overlap.",
  "3 MLAs have <50% fund utilization but above-average sanction; potential political risk zones.",
  "Completion rates in Gadchiroli have improved by 12% following the new monitoring directive."
];

export const FINANCIAL_CHART_DATA = [
  { period: "Q1", sanctioned: 5000, released: 4200, utilized: 3200, returned: 100, lapsed: 80, utilization_pct: 68 },
  { period: "Q2", sanctioned: 6000, released: 5000, utilized: 3600, returned: 150, lapsed: 200, utilization_pct: 72 },
  { period: "Q3", sanctioned: 6500, released: 5400, utilized: 4100, returned: 120, lapsed: 180, utilization_pct: 76 },
  { period: "Q4", sanctioned: 6500, released: 5600, utilized: 4300, returned: 140, lapsed: 210, utilization_pct: 77 }
];

export const DISTRICT_PERFORMANCE = [
  { district: "Pune", index: 85, utilization: 90, delayed: 8, performers: "High" },
  { district: "Nashik", index: 72, utilization: 78, delayed: 15, performers: "Mid" },
  { district: "Mumbai City", index: 88, utilization: 92, delayed: 4, performers: "High" },
  { district: "Nagpur", index: 76, utilization: 81, delayed: 12, performers: "Mid" },
  { district: "Solapur", index: 64, utilization: 68, delayed: 18, performers: "Mid" },
  { district: "Gadchiroli", index: 58, utilization: 54, delayed: 22, performers: "Low" },
  { district: "Aurangabad", index: 70, utilization: 74, delayed: 14, performers: "Mid" },
  { district: "Amravati", index: 62, utilization: 60, delayed: 19, performers: "Mid" },
  { district: "Thane", index: 82, utilization: 84, delayed: 9, performers: "High" },
  { district: "Jalgaon", index: 68, utilization: 70, delayed: 13, performers: "Mid" }
];

export const HIGH_RISK_WORKS = [
  { id: "W-1001", district: "Pune", scheme: "Urban Roads", cost: 25, delayProb: 78, risk: "High", reason: "Repeated delays" },
  { id: "W-1045", district: "Nashik", scheme: "Water Supply", cost: 15, delayProb: 61, risk: "Medium", reason: "Abnormal cost deviation" },
  { id: "W-1103", district: "Gadchiroli", scheme: "Rural Roads", cost: 8, delayProb: 85, risk: "High", reason: "Ghost progress" },
  { id: "W-1250", district: "Nagpur", scheme: "Infrastructure", cost: 42, delayProb: 45, risk: "Medium", reason: "Contractor overlap" },
  { id: "W-1380", district: "Mumbai", scheme: "Housing", cost: 110, delayProb: 30, risk: "Low", reason: "Regular audit pending" }
];

export const MLA_SCORECARD_DATA = [
  {
    name: "Shri A. Patil",
    constituency: "Nashik East",
    sanctioned: 50,
    utilized: 32,
    remaining: 16,
    lapsed: 2,
    works: { total: 120, completed: 70, ip: 35, delayed: 15 },
    utilization: 68,
    flag: "Medium utilization – potential for improvement"
  },
  {
    name: "Smt. S. Deshmukh",
    constituency: "Pune South",
    sanctioned: 75,
    utilized: 68,
    remaining: 5,
    lapsed: 2,
    works: { total: 150, completed: 110, ip: 30, delayed: 10 },
    utilization: 93,
    flag: "High performer – model utilization"
  },
  {
    name: "Shri R. Pawar",
    constituency: "Baramati",
    sanctioned: 90,
    utilized: 82,
    remaining: 6,
    lapsed: 2,
    works: { total: 200, completed: 160, ip: 30, delayed: 10 },
    utilization: 91,
    flag: "Top tier performance"
  }
];

export const FUNNEL_DATA = [
  { name: "Proposals Submitted", value: 25000 },
  { name: "Approved", value: 20000 },
  { name: "Fund Released", value: 18000 },
  { name: "Work Started", value: 15000 },
  { name: "Work Completed", value: 12000 }
];

export const DELAY_DECOMPOSITION = [
  { scheme: "Urban Roads", approval: 10, funding: 12, execution: 23, total: 45 },
  { scheme: "Rural Water Supply", approval: 8, funding: 10, execution: 30, total: 48 },
  { scheme: "Housing", approval: 15, funding: 5, execution: 20, total: 40 },
  { scheme: "Sports Infra", approval: 12, funding: 18, execution: 15, total: 45 }
];

export const CONTRACTOR_PERFORMANCE = {
  top: [
    { name: "BuildFast Infra", score: 98, completed: 45, onTime: 42, active: 12 },
    { name: "Progressive Constructions", score: 95, completed: 38, onTime: 36, active: 8 },
    { name: "Elite Engineering", score: 92, completed: 25, onTime: 24, active: 15 },
    { name: "Solid Foundations", score: 90, completed: 31, onTime: 29, active: 6 },
    { name: "Metro Buildwell", score: 88, completed: 52, onTime: 48, active: 20 }
  ],
  lowest: [
    { name: "Laggard Projects Ltd", score: 32, completed: 5, onTime: 1, active: 15 },
    { name: "SlowMo Builders", score: 38, completed: 12, onTime: 4, active: 22 },
    { name: "Stall Constructions", score: 45, completed: 8, onTime: 3, active: 10 },
    { name: "DelayInfratech", score: 48, completed: 15, onTime: 7, active: 18 },
    { name: "Pending Partners", score: 52, completed: 20, onTime: 11, active: 25 }
  ]
};

export const AGENCY_PERFORMANCE = {
  top: [
    { name: "PWD West", score: 96, sanctioned: 1200, utilized: 1150, delayRate: 2 },
    { name: "WRD Central", score: 94, sanctioned: 800, utilized: 760, delayRate: 4 },
    { name: "MSRDC North", score: 91, sanctioned: 2500, utilized: 2300, delayRate: 5 },
    { name: "MIDC East", score: 89, sanctioned: 450, utilized: 410, delayRate: 6 },
    { name: "MMRDA South", score: 87, sanctioned: 5600, utilized: 5100, delayRate: 8 }
  ],
  lowest: [
    { name: "Local Council Z", score: 28, sanctioned: 200, utilized: 45, delayRate: 65 },
    { name: "District Board X", score: 35, sanctioned: 150, utilized: 55, delayRate: 58 },
    { name: "Minor Irrigation Y", score: 42, sanctioned: 300, utilized: 120, delayRate: 45 },
    { name: "Coastal Dev Board", score: 46, sanctioned: 800, utilized: 350, delayRate: 38 },
    { name: "Rural Dev Agency C", score: 51, sanctioned: 120, utilized: 65, delayRate: 32 }
  ]
};
