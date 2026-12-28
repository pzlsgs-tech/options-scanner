/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-28T00:08:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 188032.5586,
    cashBalance: 46181.6546,
    stockMarketValue: 141757.63,
    unrealizedPnl: -8132.0,
    cashPct: 24.56,
    currency: "SGD",
    availableFunds: 151131.95,
    excessLiquidity: 154382.53,
    maintenanceMargin: 33650.03,
    usdCash: 35526.5393,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 297.6000061, marketValue: 29760.00061, unrealizedPnl: -11264.04589, dailyPnl: 8.00061, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 255.8200073, marketValue: 25582.00073, unrealizedPnl: 5368.50413, dailyPnl: -157.99927, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 82.80000305, marketValue: 565.54058083, unrealizedPnl: 42.44058083, dailyPnl: -0.47809317, currency: "USD" },
    { symbol: "NVDA", position: 160, averagePrice: 151.13067062, marketPrice: 142.19000245, marketValue: 22750.400392, unrealizedPnl: -1430.506908, dailyPnl: 57.600392, currency: "USD" },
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
