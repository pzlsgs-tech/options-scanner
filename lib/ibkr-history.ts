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
    id: "2026-12-18",
    capturedAt: "2026-12-18T00:06:00.000Z",
    source: "ibkr_live",
    nlv: 190137.1354,
    cash: 66485.7193,
    cashPct: 34.97,
    stockMv: 126590.74,
    unrealizedPnl: -5224.11,
    shortPuts: [
      {
        underlying: "AMAT",
        strike: 280,
        expiry: "2027-01-08",
        entry: 13.991616,
        mark: 4.72535515,
        unrealizedPnl: 926.626085,
        legPct: 66.23,
        spot: 313.80,
      },
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 14.60571195,
        unrealizedPnl: -991.418095,
        legPct: -211.33,
        spot: 134.35,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 313.80, unrealizedPnl: -9644.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 276.90, unrealizedPnl: 7476.73 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 134.35, unrealizedPnl: -1589.06 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 178.22, unrealizedPnl: 180.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 28.06, unrealizedPnl: -82.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 79.69, unrealizedPnl: 21.17 },
    ],
    note: "早间实盘：NLV~19.01万 SGD；现金35.0%；NVDA 150P ITM 单腿约-211%；AMAT 280P OTM 单腿约+66%；COHR股盈利+7.5k；AMAT亏损-9.6k；备兑Call无；F&G Fear~32；Brent~89.5",
    brentPrice: 89.5,
    fearGreedIndex: 32,
    marketTrend: "震荡偏强",
  },
  {
    id: "2026-12-17",
    capturedAt: "2026-12-17T00:06:00.000Z",
    source: "ibkr_live",
    nlv: 183572.1167,
    cash: 66613.3467,
    cashPct: 36.29,
    stockMv: 121673.91,
    unrealizedPnl: -12159.04,
    shortPuts: [
      {
        underlying: "AMAT",
        strike: 280,
        expiry: "2027-01-08",
        entry: 13.991616,
        mark: 10.3966036,
        unrealizedPnl: 359.50124,
        legPct: 25.69,
        spot: 305.57,
      },
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 27.1406193,
        unrealizedPnl: -2244.90883,
        legPct: -478.54,
        spot: 124.14,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 305.57, unrealizedPnl: -10467.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 260.08, unrealizedPnl: 5794.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 124.14, unrealizedPnl: -2201.66 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 172.60, unrealizedPnl: -662.73 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 26.94, unrealizedPnl: -194.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 76.35, unrealizedPnl: -1.61 },
    ],
    note: "早间实盘：NLV~18.36万 SGD；现金36.3%；NVDA 150P 深度ITM 单腿约-479%；AMAT 280P OTM 单腿约+26%；COHR股盈利+5.8k；AMAT亏损-10.5k；备兑Call无；F&G Extreme Fear~23；Brent~85",
    brentPrice: 85,
    fearGreedIndex: 23,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-16",
    capturedAt: "2026-12-16T00:07:00.000Z",
    source: "ibkr_live",
    nlv: 177132.6689,
    cash: 66432.4341,
    cashPct: 37.50,
    stockMv: 116909.1,
    unrealizedPnl: -18061.54,
    shortPuts: [
      {
        underlying: "AMAT",
        strike: 280,
        expiry: "2027-01-08",
        entry: 13.991616,
        mark: 15.69581125,
        unrealizedPnl: -170.419525,
        legPct: -12.18,
        spot: 289.63,
      },
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 30.44932555,
        unrealizedPnl: -2575.779455,
        legPct: -549.03,
        spot: 118.08,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 289.63, unrealizedPnl: -12061.10 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 247.16, unrealizedPnl: 4502.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 118.08, unrealizedPnl: -2565.26 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 174.08, unrealizedPnl: -440.73 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 26.19, unrealizedPnl: -269.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 75.10, unrealizedPnl: -10.15 },
    ],
    note: "早间实盘：NLV~17.71万 SGD；现金37.5%；NVDA 150P 深度ITM 单腿约-549%；AMAT 280P 轻微ITM 单腿约-12%；COHR股盈利+4.5k；AMAT亏损-12.1k；备兑Call无；F&G Extreme Fear~22；Brent~81.9",
    brentPrice: 81.9,
    fearGreedIndex: 22,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-15",
    capturedAt: "2026-12-15T00:06:00.000Z",
    source: "ibkr_live",
    nlv: 181488.7001,
    cash: 64384.1223,
    cashPct: 35.48,
    stockMv: 120332.64,
    unrealizedPnl: -13528.35,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 25.8634758,
        unrealizedPnl: -2117.19448,
        legPct: -4.51,
        spot: 123.85,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 299.25, unrealizedPnl: -11099.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 256.51, unrealizedPnl: 5437.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 123.85, unrealizedPnl: -2219.06 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 176.76, unrealizedPnl: -38.73 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 26.39, unrealizedPnl: -249.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 78.11, unrealizedPnl: 10.41 },
    ],
    note: "早间实盘：NLV~18.15万 SGD；现金35.5%；NVDA 150P 深度ITM 单腿约-451%；COHR股盈利+5.4k；AMAT亏损-11.1k；备兑Call已平仓；F&G Extreme Fear~24；Brent~84.6",
    brentPrice: 84.6,
    fearGreedIndex: 24,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-14",
    capturedAt: "2026-12-14T00:08:00.000Z",
    source: "ibkr_live",
    nlv: 184087.8268,
    cash: 64274.5246,
    cashPct: 34.92,
    stockMv: 122492.87,
    unrealizedPnl: -10599.94,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 22.7145996,
        unrealizedPnl: -1802.30686,
        legPct: -3.84,
        spot: 127.53,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 309.87, unrealizedPnl: -10037.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 255.83, unrealizedPnl: 5369.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 127.53, unrealizedPnl: -1998.26 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 178.04, unrealizedPnl: 153.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 26.48, unrealizedPnl: -240.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 77.12, unrealizedPnl: 3.65 },
    ],
    note: "早间实盘：NLV~18.41万 SGD；现金34.9%；NVDA 150P 深度ITM 单腿约-384%；COHR股盈利+5.4k；AMAT亏损-10.0k；备兑Call已平仓；F&G Extreme Fear~24；Brent~83.5",
    brentPrice: 83.5,
    fearGreedIndex: 24,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-12",
    capturedAt: "2026-12-12T00:06:00.000Z",
    source: "ibkr_live",
    nlv: 183731.6749,
    cash: 64257.035,
    cashPct: 34.97,
    stockMv: 122202.78,
    unrealizedPnl: -10897.92,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 22.71458435,
        unrealizedPnl: -1802.305335,
        legPct: -3.84,
        spot: 127.94,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 310.10, unrealizedPnl: -10014.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 257.00, unrealizedPnl: 5486.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 127.94, unrealizedPnl: -1973.66 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 177.89, unrealizedPnl: 131.22 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 26.48, unrealizedPnl: -240.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 77.40, unrealizedPnl: 5.56 },
    ],
    note: "早间实盘：NLV~18.37万 SGD；现金35.0%；NVDA 150P 深度ITM 单腿约-384%；COHR股盈利+5.5k；AMAT亏损-10.0k；备兑Call已平仓；F&G Extreme Fear~24；Brent~84.5",
    brentPrice: 84.5,
    fearGreedIndex: 24,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-11",
    capturedAt: "2026-12-11T00:07:44.000Z",
    source: "ibkr_live",
    nlv: 178485.193,
    cash: 64293.4608,
    cashPct: 36.02,
    stockMv: 117348.6,
    unrealizedPnl: -16249.9,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 25.21069525,
        unrealizedPnl: -2051.916425,
        legPct: -4.37,
        spot: 124.62,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 295.0, unrealizedPnl: -11524.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 234.5, unrealizedPnl: 3236.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 124.62, unrealizedPnl: -2172.86 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 178.56, unrealizedPnl: 231.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 26.36, unrealizedPnl: -252.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 76.82, unrealizedPnl: 1.60 },
    ],
    note: "早间实盘：NLV~17.85万 SGD；现金36.0%；NVDA 150P 深度ITM 单腿约-437%；COHR股盈利+3.2k；AMAT亏损-11.5k；备兑Call已平仓；F&G Extreme Fear~24；Brent~89.6",
    brentPrice: 89.6,
    fearGreedIndex: 24,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-10",
    capturedAt: "2026-12-10T00:14:28.000Z",
    source: "ibkr_live",
    nlv: 186750.63,
    cash: 64018.54,
    cashPct: 34.28,
    stockMv: 124711.92,
    unrealizedPnl: -7146.66,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 19.890745,
        unrealizedPnl: -1519.92,
        legPct: -3.24,
        spot: 136.45,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 328.0, unrealizedPnl: -8224.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 248.81, unrealizedPnl: 4667.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 136.45, unrealizedPnl: -1463.06 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 181.86, unrealizedPnl: 726.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 28.14, unrealizedPnl: -74.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 79.90, unrealizedPnl: 22.63 },
    ],
    note: "早间实盘：NLV~18.68万 SGD；现金34.3%；NVDA 150P 深度ITM 单腿约-324%；COHR股盈利+4.7k；AMAT亏损-8.2k；备兑Call已平仓；F&G Fear~29；Brent~88.2",
    brentPrice: 88.2,
    fearGreedIndex: 29,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-09",
    capturedAt: "2026-12-09T00:20:00.000Z",
    source: "ibkr_live",
    nlv: 181161.17,
    cash: 64414.78,
    cashPct: 35.56,
    stockMv: 119575.75,
    unrealizedPnl: -12738.28,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 21.8009,
        unrealizedPnl: -1710.94,
        legPct: -3.647,
        spot: 130.19,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.299551,
        mark: 1.8298,
        unrealizedPnl: 246.98,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 314.5, unrealizedPnl: -9574.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 228.5, unrealizedPnl: 2636.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 130.19, unrealizedPnl: -1838.66 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 180.5, unrealizedPnl: 522.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 27.79, unrealizedPnl: -109.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 77.90, unrealizedPnl: 8.97 },
    ],
    note: "早间实盘：NLV~18.12万；现金35.6%；NVDA 150P 深度ITM 单腿约-365%；COHR股盈利+2.6k；AMAT亏损-9.6k；备兑Call OTM；F&G Fear~31；Brent~90.7",
    brentPrice: 90.7,
    fearGreedIndex: 31,
    marketTrend: "震荡偏弱",
  },
  {
    id: "2026-12-08",
    capturedAt: "2026-12-08T00:06:00.000Z",
    source: "ibkr_live",
    nlv: 181685.83,
    cash: 64374.36,
    cashPct: 35.43,
    stockMv: 120194.71,
    unrealizedPnl: -12087.86,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 21.9774,
        unrealizedPnl: -1728.59,
        legPct: -3.684,
        spot: 130.46,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.299551,
        mark: 2.5341,
        unrealizedPnl: 176.54,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 311.0, unrealizedPnl: -9924.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 237.25, unrealizedPnl: 3511.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 130.46, unrealizedPnl: -1822.46 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 180.70, unrealizedPnl: 552.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 27.63, unrealizedPnl: -125.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 75.85, unrealizedPnl: -5.03 },
    ],
    note: "早间实盘：NLV~18.17万；现金35.4%（已平MCD）；NVDA 150P 深度ITM 单腿约-368%；COHR股盈利+3.5k；AMAT亏损-9.9k；F&G Fear~32；Brent~89.4",
    brentPrice: 89.44,
    fearGreedIndex: 32,
    marketTrend: "震荡偏弱",
  },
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
