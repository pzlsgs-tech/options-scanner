/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-22T00:07:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 193861.4865,
    cashBalance: 65747.2843,
    stockMarketValue: 129126.41,
    unrealizedPnl: -2549.86,
    cashPct: 33.91,
    currency: "SGD",
    availableFunds: 154935.71,
    excessLiquidity: 158414.51,
    maintenanceMargin: 35446.98,
    usdCash: 50516.0393,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 315.39001465, marketValue: 31539.001465, unrealizedPnl: -9485.045035, dailyPnl: -1286.998535, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 283.70999145, marketValue: 28370.999145, unrealizedPnl: 8157.502545, dailyPnl: -963.000855, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 83.2799988, marketValue: 568.8190478, unrealizedPnl: 45.7190478, dailyPnl: 13.0456738, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 141.80140685, marketValue: 8508.084411, unrealizedPnl: -1141.975989, dailyPnl: 34.884411, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 28.84000015, marketValue: 2884.000015, unrealizedPnl: -4.730585, dailyPnl: 69.000015, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 181.6799927, marketValue: 27251.998905, unrealizedPnl: 699.271705, dailyPnl: -0.001095, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 2,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 8.8426218,
      marketValue: -884.26218,
      unrealizedPnl: -415.10908,
      dailyPnl: 58.76782,
      profitPctOfCredit: -88.48,
      delta: null,
      iv: null,
      spot: 141.80,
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
