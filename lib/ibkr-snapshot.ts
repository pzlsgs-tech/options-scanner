/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-16T00:07:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 177132.6689,
    cashBalance: 66432.4341,
    stockMarketValue: 116909.1,
    unrealizedPnl: -18061.54,
    cashPct: 37.50,
    currency: "SGD",
    availableFunds: 133185.87,
    excessLiquidity: 137291.56,
    maintenanceMargin: 39841.1,
    usdCash: 51066.8462,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 289.6294861, marketValue: 28962.94861, unrealizedPnl: -12061.09789, dailyPnl: -764.05139, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 247.16000365, marketValue: 24716.000365, unrealizedPnl: 4502.503765, dailyPnl: -495.999635, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 75.09999845, marketValue: 512.94800941, unrealizedPnl: -10.15199059, dailyPnl: -19.60268459, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 118.08000185, marketValue: 7084.800111, unrealizedPnl: -2565.260289, dailyPnl: -332.399889, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 26.19000055, marketValue: 2619.000055, unrealizedPnl: -269.730545, dailyPnl: -19.999945, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 174.08000185, marketValue: 26112.0002775, unrealizedPnl: -440.7269225, dailyPnl: 0.0002775, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "AMAT",
      description: "AMAT Jan08'27 280 PUT",
      strike: 280,
      expiry: "2027-01-08",
      dte: 23,
      position: -1,
      averagePrice: 13.991616,
      marketPrice: 15.69581125,
      marketValue: -1569.581125,
      unrealizedPnl: -170.419525,
      dailyPnl: -170.419525,
      profitPctOfCredit: -12.18,
      delta: null,
      iv: null,
      spot: 289.63,
      currency: "USD",
    },
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 8,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 30.44932555,
      marketValue: -3044.932555,
      unrealizedPnl: -2575.779455,
      dailyPnl: -397.972555,
      profitPctOfCredit: -549.03,
      delta: null,
      iv: null,
      spot: 118.08,
      currency: "USD",
    },
  ],
  coveredCalls: [] as any[],
  sectors: {},
};

export function getHeldSymbols(snapshot = IBKR_SNAPSHOT): string[] {
  const set = new Set<string>();
  for (const s of snapshot.stocks || []) if (s.position) set.add(s.symbol);
  for (const p of snapshot.shortPuts || []) if (p.underlying) set.add(p.underlying);
  for (const c of snapshot.coveredCalls || []) if (c.underlying) set.add(c.underlying);
  return Array.from(set);
}

export function getShortPuts(snapshot = IBKR_SNAPSHOT) {
  return snapshot.shortPuts || [];
}

export function getCoveredCalls(snapshot = IBKR_SNAPSHOT) {
  return snapshot.coveredCalls || [];
}

export function getStockPositions(snapshot = IBKR_SNAPSHOT) {
  return snapshot.stocks || [];
}

export function portfolioRiskFlags(snapshot = IBKR_SNAPSHOT) {
  const flags: string[] = [];
  const cashUsd = snapshot.balances.usdCash ?? 0;
  for (const p of snapshot.shortPuts || []) {
    const need = (p.strike || 0) * 100 * Math.abs(p.position || 1);
    if (cashUsd < need) {
      flags.push(`空头Put ${p.underlying} ${p.strike} 行权需现金约 $${need.toLocaleString()}，当前USD现金 $${cashUsd.toLocaleString()} 不足`);
    }
  }
  if ((snapshot.balances.cashPct ?? 0) < 20) flags.push("现金占比偏低");
  return {
    flags,
    limits: { maxCashForAssignmentOk: true },
  };
}
