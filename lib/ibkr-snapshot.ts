/**
 * IBKR 实时持仓快照（唯一真相源）
 * source=ibkr_live，由「更新持仓」覆盖写入
 */
export const IBKR_SNAPSHOT = {
  updatedAt: "2026-12-19T00:06:00.000Z",
  source: "ibkr_live" as const,
  balances: {
    netLiquidation: 196496.7153,
    cashBalance: 65837.8248,
    stockMarketValue: 131817.47,
    unrealizedPnl: -179.79,
    cashPct: 33.51,
    currency: "SGD",
    availableFunds: 156219.56,
    excessLiquidity: 160147.92,
    maintenanceMargin: 36348.8,
    usdCash: 50516.0393,
  },
  stocks: [
    { symbol: "AMAT", position: 100, averagePrice: 410.240465, marketPrice: 327.05999755, marketValue: 32705.999755, unrealizedPnl: -8318.046745, dailyPnl: 48.999755, currency: "USD" },
    { symbol: "COHR", position: 100, averagePrice: 202.134966, marketPrice: 293.8999939, marketValue: 29389.99939, unrealizedPnl: 9176.50279, dailyPnl: 652.99939, currency: "USD" },
    { symbol: "IBKR", position: 6.8302, averagePrice: 76.58633715, marketPrice: 82.0, marketValue: 560.0764, unrealizedPnl: 36.9764, dailyPnl: 11.816246, currency: "USD" },
    { symbol: "NVDA", position: 60, averagePrice: 160.83434, marketPrice: 141.4600067, marketValue: 8487.600402, unrealizedPnl: -1162.459998, dailyPnl: 221.400402, currency: "USD" },
    { symbol: "SMERY", position: 100, averagePrice: 28.887306, marketPrice: 28.1499996, marketValue: 2814.99996, unrealizedPnl: -73.73064, dailyPnl: 8.99996, currency: "USD" },
    { symbol: "VWRA", position: 150, averagePrice: 177.01818133, marketPrice: 180.9660034, marketValue: 27144.90051, unrealizedPnl: 592.17331, dailyPnl: 411.90051, currency: "USD" },
  ],
  shortPuts: [
    {
      underlying: "NVDA",
      description: "NVDA Dec24'26 150 PUT",
      strike: 150,
      expiry: "2026-12-24",
      dte: 5,
      position: -1,
      averagePrice: 4.691531,
      marketPrice: 9.79212095,
      marketValue: -979.212095,
      unrealizedPnl: -510.058995,
      dailyPnl: 332.427905,
      profitPctOfCredit: -108.72,
      delta: null,
      iv: null,
      spot: 141.46,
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
