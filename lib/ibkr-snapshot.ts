/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-10T00:14:28.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 186750.63,
    cashBalance: 64018.54,
    stockMarketValue: 124711.92,
    unrealizedPnl: -7146.66,
    cashPct: 34.28,
    currency: "SGD",
    availableFunds: 147693.06,
    excessLiquidity: 151153.36,
    maintenanceMargin: 35597.27,
    usdCash: 49531.87,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 328.0, marketValue: 32800.0, unrealizedPnl: -8224.05, dailyPnl: 1162.0, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 248.81, marketValue: 24881.0, unrealizedPnl: 4667.5, dailyPnl: 1831.0, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.586337, marketPrice: 79.90, marketValue: 545.73, unrealizedPnl: 22.63, dailyPnl: 13.11, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 136.45, marketValue: 8187.0, unrealizedPnl: -1463.06, dailyPnl: 395.4, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 28.14, marketValue: 2814.0, unrealizedPnl: -74.73, dailyPnl: 35.0, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.018181, marketPrice: 181.86, marketValue: 27279.0, unrealizedPnl: 726.27, dailyPnl: 0.0, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 14,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 19.890745,
      marketValue: -1989.07,
      unrealizedPnl: -1519.92,
      dailyPnl: 208.93,
      profitPctOfCredit: -3.24,
      delta: null,
      iv: null,
      spot: 136.45,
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
