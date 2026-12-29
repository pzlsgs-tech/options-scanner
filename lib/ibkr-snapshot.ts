/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-29T00:07:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 188875.7032,
    cashBalance: 46252.3087,
    stockMarketValue: 142529.98,
    unrealizedPnl: -7589.12,
    cashPct: 24.49,
    currency: "SGD",
    availableFunds: 151500,
    excessLiquidity: 154800,
    maintenanceMargin: 34000,
    usdCash: 35526.5393,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 304.79000855, marketValue: 30479.000855, unrealizedPnl: -10545.045645, dailyPnl: 727.000855, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 253.25, marketValue: 25325.0, unrealizedPnl: 5111.5034, dailyPnl: -415.0, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 81.80000305, marketValue: 558.71038083, unrealizedPnl: 35.61038083, dailyPnl: -7.30829317, currency: "USD" },
    { symbol: "NVDA", position: 160, averagePrice: 151.13067062, marketPrice: 141.97999575, marketValue: 22716.79932, unrealizedPnl: -1464.10798, dailyPnl: 23.99932, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 29.51000025, marketValue: 2951.000025, unrealizedPnl: 62.269425, dailyPnl: 13.000025, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 183.3200073, marketValue: 27498.001095, unrealizedPnl: 945.273895, dailyPnl: 0.001095, currency: "USD" },
  ],
  shortPuts: [] as any[],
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
