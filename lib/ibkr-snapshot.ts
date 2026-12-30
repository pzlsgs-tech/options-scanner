/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-30T00:07:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 186609.7,
    cashBalance: 46262.9303,
    stockMarketValue: 140239.9,
    unrealizedPnl: -9913.69,
    cashPct: 24.79,
    currency: "SGD",
    availableFunds: 150788.57,
    excessLiquidity: 153937.81,
    maintenanceMargin: 32671.89,
    usdCash: 35526.5393,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 297.51000975, marketValue: 29751.000975, unrealizedPnl: -11273.045525, dailyPnl: -647.999025, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 246.8899994, marketValue: 24688.99994, unrealizedPnl: 4475.50334, dailyPnl: -511.00006, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 81.59999845, marketValue: 557.34430941, unrealizedPnl: 34.24430941, dailyPnl: -1.50265459, currency: "USD" },
    { symbol: "NVDA", position: 160, averagePrice: 151.13067062, marketPrice: 139.5299988, marketValue: 22324.799808, unrealizedPnl: -1856.107492, dailyPnl: -371.200192, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 29.65999985, marketValue: 2965.999985, unrealizedPnl: 77.269385, dailyPnl: 14.999985, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 183.19999695, marketValue: 27479.9995425, unrealizedPnl: 927.2723425, dailyPnl: -0.0004575, currency: "USD" },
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
