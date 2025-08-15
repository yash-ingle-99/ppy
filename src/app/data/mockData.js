export const dashboardData = {
  aum: {
    value: "12.19 Cr",
    momChange: "+0.77%",
    isPositive: true
  },
  sip: {
    value: "1.39 Lakh",
    momChange: "+0%",
    isPositive: true
  },
  stats: {
    purchases: { count: 0, amount: "0.00 INR" },
    redemptions: { count: 0, amount: "0.00 INR" },
    rejectedTransactions: { count: 0, amount: "0.00 INR" },
    sipRejections: { count: 0, amount: "0.00 INR" },
    newSip: { count: 0, amount: "0.00 INR" }
  },
  clientsData: [
    { name: "Active", value: 3824, x: 50, y: 50, size: 70, color: "#DC2626" },
    { name: "InActive", value: 541, x: 30, y: 30, size: 50, color: "#B91C1C" },
    { name: "Online", value: 60, x: 70, y: 70, size: 40, color: "#F97316" },
    { name: "New", value: 2, x: 20, y: 80, size: 25, color: "#10B981" }
  ],
  sipBusinessData: [
    { month: "Mar", amount: 1.5, count: 110 },
    { month: "Apr", amount: 0, count: 0 },
    { month: "May", amount: 1.5, count: 0 },
    { month: "Jun", amount: 1.5, count: 0 }
  ],
  monthlyMISData: [
    { month: "Jan", inflow: 0.3, outflow: 0.25, netflow: 0.05 },
    { month: "Feb", inflow: 0.2, outflow: 0.3, netflow: -0.1 },
    { month: "Mar", inflow: 0.4, outflow: 0.15, netflow: 0.25 },
    { month: "Apr", inflow: 0.1, outflow: 0.35, netflow: -0.25 },
    { month: "May", inflow: 0.35, outflow: 0.1, netflow: 0.25 },
    { month: "Jun", inflow: 0.25, outflow: 0.2, netflow: 0.05 }
  ]
};

export const timeRanges = [
  { label: "3 Days", value: "3d" },
  { label: "7 Days", value: "7d" },
  { label: "10 Days", value: "10d" },
  { label: "30 Days", value: "30d" }
];

export const navItems = [
  "HOME", "CRM", "UTILITIES", "INSURANCE", "ASSETS", "MUTUAL", 
  "RESEARCH", "TRANSACT ONLINE", "GOAL GPS", "FINANCIAL PLANNING", 
  "WEALTH REPORT", "OTHER"
];