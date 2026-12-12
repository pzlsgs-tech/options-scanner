/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-12T00:06:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 183731.6749,
    cashBalance: 64257.035,
    stockMarketValue: 122202.78,
    unrealizedPnl: -10897.92,
    cashPct: 34.97,
    currency: "SGD",
    availableFunds: 145917.61,
    excessLiquidity: 149301.57,
    maintenanceMargin: 34430.1,
    usdCash: 49531.8746,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 310.1000061, marketValue: 31010.00061, unrealizedPnl: -10014.04589, dailyPnl: 1320.00061, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 257.0, marketValue: 25700.0, unrealizedPnl: 5486.5034, dailyPnl: 1781.0, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 77.40000155, marketValue: 528.65749059, unrealizedPnl: 5.55749059, dailyPnl: 0.47812459, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 127.94000245, marketValue: 7676.400147, unrealizedPnl: -1973.660253, dailyPnl: 142.200147, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 26.47999955, marketValue: 2647.999955, unrealizedPnl: -240.730645, dailyPnl: 7.999955, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 177.89300535, marketValue: 26683.9508025, unrealizedPnl: 131.2236025, dailyPnl: -100.0491975, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 12,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 22.71458435,
      marketValue: -2271.458435,
      unrealizedPnl: -1802.305335,
      dailyPnl: 246.481565,
      profitPctOfCredit: -3.84,
      delta: null,
      iv: null,
      spot: 127.94,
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
