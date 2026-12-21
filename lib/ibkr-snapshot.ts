/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-21T00:08:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 195567.8117,
    cashBalance: 65812.7673,
    stockMarketValue: 131036.48,
    unrealizedPnl: -1039.22,
    cashPct: 33.65,
    currency: "SGD",
    availableFunds: null,
    excessLiquidity: null,
    maintenanceMargin: null,
    usdCash: 50516.0393,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 326.0, marketValue: 32600.0, unrealizedPnl: -8424.0465, dailyPnl: -226.0, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 291.0, marketValue: 29100.0, unrealizedPnl: 8886.5034, dailyPnl: -234.0, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 81.37000275, marketValue: 555.77339278, unrealizedPnl: 32.67339278, dailyPnl: 0.00001878, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 140.19999695, marketValue: 8411.999817, unrealizedPnl: -1238.060583, dailyPnl: -61.200183, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 28.1499996, marketValue: 2814.99996, unrealizedPnl: -73.73064, dailyPnl: 8.99996, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 180.8600006, marketValue: 27129.00009, unrealizedPnl: 576.27289, dailyPnl: 0.00009, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 3,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 9.79212,
      marketValue: -979.212,
      unrealizedPnl: -510.0589,
      dailyPnl: 332.428,
      profitPctOfCredit: -108.72,
      delta: -0.8157,
      iv: null,
      spot: 140.20,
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
