/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-17T00:06:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 183572.1167,
    cashBalance: 66613.3467,
    stockMarketValue: 121673.91,
    unrealizedPnl: -12159.04,
    cashPct: 36.29,
    currency: "SGD",
    availableFunds: 139587.78,
    excessLiquidity: 143505.26,
    maintenanceMargin: 40066.86,
    usdCash: 51066.8462,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 305.5700073, marketValue: 30557.00073, unrealizedPnl: -10467.04577, dailyPnl: 1544.00073, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 260.07998655, marketValue: 26007.998655, unrealizedPnl: 5794.502055, dailyPnl: 888.998655, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 76.34999845, marketValue: 521.48575941, unrealizedPnl: -1.61424059, dailyPnl: 8.26453141, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 124.1399994, marketValue: 7448.399964, unrealizedPnl: -2201.660436, dailyPnl: 295.199964, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 26.94000055, marketValue: 2694.000055, unrealizedPnl: -194.730545, dailyPnl: 74.000055, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 172.6000061, marketValue: 25890.000915, unrealizedPnl: -662.726285, dailyPnl: 0.000915, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "AMAT",
      description: "AMAT Jan08'27 280 PUT",
      strike: 280,
      expiry: "2027-01-08",
      dte: 22,
      position: -1,
      averagePrice: 13.991616,
      marketPrice: 10.3966036,
      marketValue: -1039.66036,
      unrealizedPnl: 359.50124,
      dailyPnl: 436.11964,
      profitPctOfCredit: 25.69,
      delta: null,
      iv: null,
      spot: 305.57,
      currency: "USD",
    },
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 7,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 27.1406193,
      marketValue: -2714.06193,
      unrealizedPnl: -2244.90883,
      dailyPnl: 367.73807,
      profitPctOfCredit: -478.54,
      delta: null,
      iv: null,
      spot: 124.14,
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
