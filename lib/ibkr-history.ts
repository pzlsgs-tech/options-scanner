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
    id: "2026-12-07",
    capturedAt: "2026-12-07T00:08:46.000Z",
    source: "ibkr_live",
    nlv: 183412.95,
    cash: 27282.71,
    cashPct: 14.9,
    stockMv: 158691.47,
    unrealizedPnl: -9877.54,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 15.4657,
        unrealizedPnl: -1077.42,
        legPct: -2.297,
        spot: 139.64,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.299551,
        mark: 2.3665,
        unrealizedPnl: 193.31,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 322.0, unrealizedPnl: -8824.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 246.0, unrealizedPnl: 4386.50 },
      { symbol: "MCD", qty: 100, avg: 280.30, mark: 284.64, unrealizedPnl: 433.97 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 139.64, unrealizedPnl: -1271.66 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 183.00, unrealizedPnl: 897.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 28.03, unrealizedPnl: -85.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 75.04, unrealizedPnl: -10.56 },
    ],
    note: "早间实盘：NLV~18.34万；现金14.9%；NVDA 150P 深度ITM 单腿约-230%；COHR股仍盈利+4.4k；AMAT亏损收窄至-8.8k；F&G Fear~40；Brent~91.6",
    brentPrice: 91.6,
    fearGreedIndex: 40,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-05",
    capturedAt: "2026-12-05T00:08:42.000Z",
    source: "ibkr_live",
    nlv: 183585.99,
    cash: 27268.69,
    cashPct: 14.9,
    stockMv: 158858.43,
    unrealizedPnl: -9603.70,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.692,
        mark: 15.466,
        unrealizedPnl: -1077.42,
        legPct: -2.296,
        spot: 134.02,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.300,
        mark: 3.453,
        unrealizedPnl: 84.66,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 316.43, unrealizedPnl: -9381.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 237.46, unrealizedPnl: 3532.63 },
      { symbol: "MCD", qty: 100, avg: 280.30, mark: 284.94, unrealizedPnl: 463.96 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 134.02, unrealizedPnl: -1608.70 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 183.00, unrealizedPnl: 897.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 28.03, unrealizedPnl: -85.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 74.70, unrealizedPnl: -12.88 },
    ],
    note: "早间实盘：NLV~18.36万；现金14.9%；NVDA 150P 深度ITM 单腿约-230%；COHR股仍盈利+3.5k但回撤；AMAT亏损扩大至-9.4k；F&G Fear~41；Brent~91.5",
    brentPrice: 91.5,
    fearGreedIndex: 41,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-04",
    capturedAt: "2026-12-04T00:06:00.000Z",
    source: "ibkr_live",
    nlv: 192780.39,
    cash: 27262.80,
    cashPct: 14.1,
    stockMv: 167527.09,
    unrealizedPnl: -366.25,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.692,
        mark: 7.869,
        unrealizedPnl: -317.72,
        legPct: -0.677,
        spot: 149.53,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.300,
        mark: 9.005,
        unrealizedPnl: -470.55,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 343.53, unrealizedPnl: -6671.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 269.00, unrealizedPnl: 6686.50 },
      { symbol: "MCD", qty: 100, avg: 280.30, mark: 280.79, unrealizedPnl: 48.96 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 149.53, unrealizedPnl: -678.22 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 184.64, unrealizedPnl: 1143.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 28.78, unrealizedPnl: -10.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 77.30, unrealizedPnl: 4.87 },
    ],
    note: "早间实盘：NLV~19.28万；现金14.1%；NVDA 150P 单腿约-68%；COHR股+6.7k；AMAT亏损收窄至-6.7k；F&G Neutral~47；Brent~93",
    brentPrice: 93,
    fearGreedIndex: 47,
    marketTrend: "震荡偏强",
  },
  {
    id: "2026-12-03",
    capturedAt: "2026-12-03T00:10:00.000Z",
    source: "ibkr_live",
    nlv: 188827.36,
    cash: 27030.19,
    cashPct: 14.3,
    stockMv: 163107.06,
    unrealizedPnl: -4222.02,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.692,
        mark: 7.287,
        unrealizedPnl: -259.52,
        legPct: -0.553,
        spot: 150.0,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.300,
        mark: 6.630,
        unrealizedPnl: -233.03,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 328.0, unrealizedPnl: -8224.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 254.0, unrealizedPnl: 5186.50 },
      { symbol: "MCD", qty: 100, avg: 280.30, mark: 278.20, unrealizedPnl: -210.04 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 150.0, unrealizedPnl: -650.26 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 184.42, unrealizedPnl: 1110.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 27.98, unrealizedPnl: -90.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 76.5, unrealizedPnl: -0.59 },
    ],
    note: "早间实盘：NLV~18.88万；现金14.3%；NVDA 150P 单腿约-55%；COHR股+5.2k；AMAT深亏扩大至-8.2k；F&G Fear~32；Brent~95",
    brentPrice: 95,
    fearGreedIndex: 32,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-02",
    capturedAt: "2026-12-02T00:10:00.000Z",
    source: "ibkr_live",
    nlv: 191307.24,
    cash: 27010.45,
    cashPct: 14.1,
    stockMv: 165513.12,
    unrealizedPnl: -1586.16,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.692,
        mark: 5.755,
        unrealizedPnl: -106.32,
        legPct: -0.227,
        spot: 156.22,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.300,
        mark: 7.846,
        unrealizedPnl: -354.60,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 342.32, unrealizedPnl: -6792.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 261.50, unrealizedPnl: 5936.50 },
      { symbol: "MCD", qty: 100, avg: 280.30, mark: 272.82, unrealizedPnl: -748.04 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 156.22, unrealizedPnl: -276.86 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 184.26, unrealizedPnl: 1086.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 27.74, unrealizedPnl: -114.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 76.20, unrealizedPnl: -2.64 },
    ],
    note: "早间实盘：NLV~19.13万；现金14.1%；NVDA 150P 单腿约-23%；COHR股+5.9k；AMAT深亏收窄；F&G Fear~32；Brent~93",
    brentPrice: 93,
    fearGreedIndex: 32,
    marketTrend: "反弹",
  },
  {
    id: "2026-12-01-mid",
    capturedAt: "2026-12-01T03:58:00.000Z",
    source: "ibkr_live",
    nlv: 187090.06,
    cash: 26940.48,
    cashPct: 14.4,
    stockMv: 161366.66,
    unrealizedPnl: -5299.28,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.692,
        mark: 8.636,
        unrealizedPnl: -394.42,
        legPct: -0.841,
        spot: 153.62,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.300,
        mark: 3.885,
        unrealizedPnl: 41.5,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 336.23, unrealizedPnl: -7401.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 247.90, unrealizedPnl: 4576.50 },
      { symbol: "MCD", qty: 100, avg: 280.30, mark: 278.69, unrealizedPnl: -161.04 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 153.62, unrealizedPnl: -432.86 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 182.36, unrealizedPnl: 801.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 26.56, unrealizedPnl: -232.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 79.03, unrealizedPnl: 16.68 },
    ],
    note: "午间实盘：NLV~18.71万；现金14.4%；NVDA 150P 单腿约-84%；COHR股+4.6k；AMAT仍深亏；F&G Fear~29",
    brentPrice: 91.6,
    fearGreedIndex: 29,
    marketTrend: "震荡",
  },
  {
    id: "2026-12-01",
    capturedAt: "2026-12-01T03:34:00.000Z",
    source: "ibkr_live",
    nlv: 187079.85,
    cash: 26939.01,
    cashPct: 14.4,
    stockMv: 161357.85,
    unrealizedPnl: -5298.99,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.692,
        mark: 8.636,
        unrealizedPnl: -394.42,
        legPct: -0.841,
        spot: 153.67,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.3,
        mark: 3.885,
        unrealizedPnl: 41.5,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 335.86, unrealizedPnl: -7438.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 247.85, unrealizedPnl: 4571.5 },
      { symbol: "MCD", qty: 100, avg: 280.3, mark: 278.69, unrealizedPnl: -161.04 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 153.67, unrealizedPnl: -429.86 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 182.36, unrealizedPnl: 801.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 26.56, unrealizedPnl: -232.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 79.03, unrealizedPnl: 16.68 },
    ],
    note: "中午实盘：NLV~18.71万；现金14.4%；NVDA 150P 单腿约-84%；COHR股+4.6k；AMAT仍深亏；F&G Fear~29",
    brentPrice: 96.3,
    fearGreedIndex: 29,
    marketTrend: "震荡",
  },
  {
    id: "2026-11-30",
    capturedAt: "2026-11-30T00:21:00.000Z",
    source: "ibkr_live",
    nlv: 183075.78,
    cash: 26961.26,
    cashPct: 14.73,
    stockMv: 157596.4,
    unrealizedPnl: -9286.78,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 10.76,
        unrealizedPnl: -606.84,
        legPct: -1.293,
        spot: 151.13,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.299551,
        mark: 2.137,
        unrealizedPnl: 216.24,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 326.26, unrealizedPnl: -8398.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 236.0, unrealizedPnl: 3386.5 },
      { symbol: "MCD", qty: 100, avg: 280.3, mark: 282.62, unrealizedPnl: 231.96 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 151.13, unrealizedPnl: -582.26 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 180.98, unrealizedPnl: 594.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 26.23, unrealizedPnl: -265.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 78.23, unrealizedPnl: 11.23 },
    ],
    note: "NLV~18.31万；NVDA Put 近ATM 浮亏扩大；COHR股强",
    marketTrend: "震荡",
  },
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
