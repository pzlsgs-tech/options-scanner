/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-11T00:07:44.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 178485.193,
    cashBalance: 64293.4608,
    stockMarketValue: 117348.6,
    unrealizedPnl: -16249.9,
    cashPct: 36.02,
    currency: "SGD",
    availableFunds: null,
    excessLiquidity: null,
    maintenanceMargin: null,
    usdCash: 49531.8746,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 295.0, marketValue: 29500.0, unrealizedPnl: -11524.0465, dailyPnl: -3098.0, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 234.5, marketValue: 23450.0, unrealizedPnl: 3236.5034, dailyPnl: -626.0, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 76.82, marketValue: 524.696, unrealizedPnl: 1.596, dailyPnl: -19.876, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 124.62, marketValue: 7477.200, unrealizedPnl: -2172.860, dailyPnl: -492.000, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 26.36, marketValue: 2636.000, unrealizedPnl: -252.731, dailyPnl: -178.000, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 178.56, marketValue: 26784.000, unrealizedPnl: 231.272, dailyPnl: 0.0, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 13,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 25.21069525,
      marketValue: -2521.069525,
      unrealizedPnl: -2051.916425,
      dailyPnl: -559.879525,
      profitPctOfCredit: -4.37,
      delta: null,
      iv: null,
      spot: 124.62,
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
