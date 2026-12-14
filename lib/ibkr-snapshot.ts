/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-14T00:08:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 184087.8268,
    cashBalance: 64274.5246,
    stockMarketValue: 122492.87,
    unrealizedPnl: -10599.94,
    cashPct: 34.92,
    currency: "SGD",
    availableFunds: 145917.61,
    excessLiquidity: 149301.57,
    maintenanceMargin: 34430.1,
    usdCash: 49531.8746,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 309.8699951, marketValue: 30986.99951, unrealizedPnl: -10037.04699, dailyPnl: -0.0000017, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 255.83000185, marketValue: 25583.000185, unrealizedPnl: 5369.503585, dailyPnl: 0.0000019, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 77.12000275, marketValue: 526.74504278, unrealizedPnl: 3.64504278, dailyPnl: 0.00000003, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 127.5299988, marketValue: 7651.799928, unrealizedPnl: -1998.260472, dailyPnl: 0.00000125, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 26.47999955, marketValue: 2647.999955, unrealizedPnl: -240.730645, dailyPnl: 7.999955, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 178.0399933, marketValue: 26705.998995, unrealizedPnl: 153.271795, dailyPnl: -0.001005, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 10,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 22.7145996,
      marketValue: -2271.45996,
      unrealizedPnl: -1802.30686,
      dailyPnl: 246.48004,
      profitPctOfCredit: -3.84,
      delta: null,
      iv: null,
      spot: 127.53,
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
