/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2027-01-02T00:06:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 182776.29,
    cashBalance: 46350.0,
    stockMarketValue: 136309.13,
    unrealizedPnl: -14127.26,
    cashPct: 25.36,
    currency: "SGD",
    availableFunds: 148969.08,
    excessLiquidity: 151940.63,
    maintenanceMargin: 30835.66,
    usdCash: 35526.5393,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 286.24, marketValue: 28624.0, unrealizedPnl: -12400.05, dailyPnl: 0.0, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 239.46, marketValue: 23946.0, unrealizedPnl: 3732.50, dailyPnl: 0.0, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 77.57, marketValue: 529.82, unrealizedPnl: 6.72, dailyPnl: 0.0, currency: "USD" },
    { symbol: "NVDA", position: 160, averagePrice: 151.13067062, marketPrice: 134.85, marketValue: 21576.0, unrealizedPnl: -2604.91, dailyPnl: 0.0, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 29.05, marketValue: 2905.0, unrealizedPnl: 16.27, dailyPnl: -36.0, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 181.52, marketValue: 27228.0, unrealizedPnl: 675.27, dailyPnl: -132.0, currency: "USD" },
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
