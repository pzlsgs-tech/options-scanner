/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-23T00:07:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 185995.8238,
    cashBalance: 65737.902,
    stockMarketValue: 121975.07,
    unrealizedPnl: -10403.68,
    cashPct: 35.34,
    currency: "SGD",
    availableFunds: 149977.29,
    excessLiquidity: 153155.59,
    maintenanceMargin: 32840.24,
    usdCash: 50516.0393,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 301.5, marketValue: 30150.0, unrealizedPnl: -10874.0465, dailyPnl: -1625.0, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 250.44000245, marketValue: 25044.000245, unrealizedPnl: 4830.503645, dailyPnl: -3409.999755, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 82.4414978, marketValue: 563.09191827, unrealizedPnl: 39.99191827, dailyPnl: -4.01958773, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 136.3500061, marketValue: 8181.000366, unrealizedPnl: -1469.060034, dailyPnl: -305.399634, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 28.59000015, marketValue: 2859.000015, unrealizedPnl: -29.730585, dailyPnl: -24.999985, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 180.8999939, marketValue: 27134.999085, unrealizedPnl: 582.271885, dailyPnl: -0.000915, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 1,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 14.7938442,
      marketValue: -1479.38442,
      unrealizedPnl: -1010.23132,
      dailyPnl: -587.06442,
      profitPctOfCredit: -215.33,
      delta: null,
      iv: null,
      spot: 136.35,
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
