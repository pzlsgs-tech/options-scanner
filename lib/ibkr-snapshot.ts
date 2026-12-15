/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-15T00:06:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 181488.7001,
    cashBalance: 64384.1223,
    stockMarketValue: 120332.64,
    unrealizedPnl: -13528.35,
    cashPct: 35.48,
    currency: "SGD",
    availableFunds: 144144.12,
    excessLiquidity: 147670.51,
    maintenanceMargin: 33818.19,
    usdCash: 49532.5846,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 299.25, marketValue: 29925.0, unrealizedPnl: -11099.0465, dailyPnl: -1062.0, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 256.51000975, marketValue: 25651.000975, unrealizedPnl: 5437.504375, dailyPnl: 68.000975, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 78.1100006, marketValue: 533.5069261, unrealizedPnl: 10.4069261, dailyPnl: 6.7619021, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 123.84999845, marketValue: 7430.999907, unrealizedPnl: -2219.060493, dailyPnl: -220.800093, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 26.3899994, marketValue: 2638.99994, unrealizedPnl: -249.73066, dailyPnl: -9.00006, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 176.7599945, marketValue: 26513.999175, unrealizedPnl: -38.728025, dailyPnl: -0.000825, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 9,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 25.8634758,
      marketValue: -2586.34758,
      unrealizedPnl: -2117.19448,
      dailyPnl: -291.67758,
      profitPctOfCredit: -4.51,
      delta: null,
      iv: null,
      spot: 123.85,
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
