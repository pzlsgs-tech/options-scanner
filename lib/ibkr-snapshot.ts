/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-18T00:06:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 190137.1354,
    cashBalance: 66485.7193,
    stockMarketValue: 126590.74,
    unrealizedPnl: -5224.11,
    cashPct: 34.97,
    currency: "SGD",
    availableFunds: 145062.23,
    excessLiquidity: 149321.95,
    maintenanceMargin: 40815.19,
    usdCash: 51066.8462,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 313.7999878, marketValue: 31379.99878, unrealizedPnl: -9644.04772, dailyPnl: 889.99878, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 276.90231325, marketValue: 27690.231325, unrealizedPnl: 7476.734725, dailyPnl: 1792.231325, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 79.686203, marketValue: 544.27270373, unrealizedPnl: 21.17270373, dailyPnl: 24.15297373, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 134.3500061, marketValue: 8061.000366, unrealizedPnl: -1589.060034, dailyPnl: 664.200366, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 28.05999945, marketValue: 2805.999945, unrealizedPnl: -82.730655, dailyPnl: 109.999945, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 178.2200012, marketValue: 26733.00018, unrealizedPnl: 180.27298, dailyPnl: 0.00018, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "AMAT",
      description: "AMAT Jan08'27 280 PUT",
      strike: 280,
      expiry: "2027-01-08",
      dte: 21,
      position: -1,
      averagePrice: 13.991616,
      marketPrice: 4.72535515,
      marketValue: -472.535515,
      unrealizedPnl: 926.626085,
      dailyPnl: 560.604485,
      profitPctOfCredit: 66.23,
      delta: null,
      iv: null,
      spot: 313.80,
      currency: "USD",
    },
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 6,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 14.60571195,
      marketValue: -1460.571195,
      unrealizedPnl: -991.418095,
      dailyPnl: 1238.068805,
      profitPctOfCredit: -211.33,
      delta: null,
      iv: null,
      spot: 134.35,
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
