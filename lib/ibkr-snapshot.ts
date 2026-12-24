/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-24T00:08:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 189081.8207,
    cashBalance: 65763.57,
    stockMarketValue: 124442.21,
    unrealizedPnl: -7358.91,
    cashPct: 34.78,
    currency: "SGD",
    availableFunds: 150860.86,
    excessLiquidity: 154239.29,
    maintenanceMargin: 34842.53,
    usdCash: 50526.5393,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 303.5, marketValue: 30350.0, unrealizedPnl: -10674.0465, dailyPnl: 355.5, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 260.96069335, marketValue: 26096.069335, unrealizedPnl: 5882.572735, dailyPnl: 1233.069335, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 82.2200012, marketValue: 561.5790522, unrealizedPnl: 38.4790522, dailyPnl: 1.5026522, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 140.69999695, marketValue: 8441.999817, unrealizedPnl: -1208.060583, dailyPnl: 346.199817, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 29.3199997, marketValue: 2931.99997, unrealizedPnl: 43.26937, dailyPnl: 72.99997, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 181.8600006, marketValue: 27279.00009, unrealizedPnl: 726.27289, dailyPnl: 0.00009, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 0,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 9.3173256,
      marketValue: -931.73256,
      unrealizedPnl: -462.57946,
      dailyPnl: 579.77744,
      profitPctOfCredit: -98.60,
      delta: null,
      iv: null,
      spot: 140.70,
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
