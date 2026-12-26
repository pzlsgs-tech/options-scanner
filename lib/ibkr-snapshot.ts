/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-26T00:06:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 187488.1432,
    cashBalance: 46170.5756,
    stockMarketValue: 141224.32,
    unrealizedPnl: -8629.33,
    cashPct: 24.63,
    currency: "SGD",
    availableFunds: null,
    excessLiquidity: null,
    maintenanceMargin: null,
    usdCash: 35526.5393,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 296.95999145, marketValue: 29695.999145, unrealizedPnl: -11328.047355, dailyPnl: -516.000855, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 255.3500061, marketValue: 25535.00061, unrealizedPnl: 5321.50401, dailyPnl: -637.99939, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 83.0, marketValue: 566.9066, unrealizedPnl: 43.8066, dailyPnl: 5.942274, currency: "USD" },
    { symbol: "NVDA", position: 160, averagePrice: 151.13067062, marketPrice: 140.8699951, marketValue: 22539.199216, unrealizedPnl: -1641.708084, dailyPnl: 9.599216, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 29.37999915, marketValue: 2937.999915, unrealizedPnl: 49.269315, dailyPnl: 5.999915, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 183.3200073, marketValue: 27498.001095, unrealizedPnl: 945.273895, dailyPnl: 219.001095, currency: "USD" },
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
