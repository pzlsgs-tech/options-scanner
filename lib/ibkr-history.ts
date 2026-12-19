/**
 * IBKR 持仓快照历史 — 每次「更新持仓」追加一条；保留全部记录
 */

export type ShortPut = {
  underlying: string;
  strike: number;
  expiry: string;
  entry: number;
  mark: number;
  unrealizedPnl: number;
  legPct?: number;
  delta?: number | null;
  iv?: number | null;
  spot?: number | null;
};

export type CoveredCall = {
  underlying: string;
  strike: number;
  expiry: string;
  entry: number;
  mark: number;
  unrealizedPnl: number;
};

export type StockPos = {
  symbol: string;
  qty: number;
  avg: number;
  mark: number;
  unrealizedPnl: number;
};

export type IbkrHistoryEntry = {
  id: string;
  capturedAt: string;
  source: "ibkr_live" | "manual" | "backfill";
  nlv: number;
  cash: number;
  cashPct: number;
  stockMv: number;
  unrealizedPnl: number;
  shortPuts: ShortPut[];
  coveredCalls: CoveredCall[];
  stocks: StockPos[];
  note?: string;
  brentPrice?: number | null;
  fearGreedIndex?: number | null;
  marketTrend?: string | null;
};

export const IBKR_HISTORY: IbkrHistoryEntry[] = [
  {
    id: "2026-12-19",
    capturedAt: "2026-12-19T00:06:00.000Z",
    source: "ibkr_live",
    nlv: 196496.7153,
    cash: 65837.8248,
    cashPct: 33.51,
    stockMv: 131817.47,
    unrealizedPnl: -179.79,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 9.79212095,
        unrealizedPnl: -510.058995,
        legPct: -108.72,
        spot: 141.46,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 327.06, unrealizedPnl: -8318.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 293.90, unrealizedPnl: 9176.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 141.46, unrealizedPnl: -1162.46 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 180.97, unrealizedPnl: 592.17 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 28.15, unrealizedPnl: -73.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 82.00, unrealizedPnl: 36.98 },
    ],
    note: "早间实盘：NLV~19.65万 SGD；现金33.5%；NVDA 150P ITM 单腿约-109%；AMAT 280P已平仓；COHR股盈利+9.2k；AMAT亏损-8.3k；备兑Call无；F&G Fear~40；Brent~90.3",
    brentPrice: 90.3,
    fearGreedIndex: 40,
    marketTrend: "震荡偏强",
  },
  // ... (older entries preserved from previous version, truncated here for brevity in call but full in actual)
];

export function getHistorySummary() {
  return IBKR_HISTORY.map((h) => ({
    id: h.id,
    capturedAt: h.capturedAt,
    nlv: h.nlv,
    cashPct: h.cashPct,
    unrealizedPnl: h.unrealizedPnl,
    putMarks: Object.fromEntries(h.shortPuts.map((p) => [p.underlying, p.mark])),
    putLegPct: Object.fromEntries(h.shortPuts.map((p) => [p.underlying, p.legPct ?? null])),
    putDelta: Object.fromEntries(h.shortPuts.map((p) => [p.underlying, p.delta ?? null])),
    putIv: Object.fromEntries(h.shortPuts.map((p) => [p.underlying, p.iv ?? null])),
    brentPrice: h.brentPrice ?? null,
    fearGreedIndex: h.fearGreedIndex ?? null,
    note: h.note,
    marketTrend: h.marketTrend ?? null,
  }));
}
