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
    id: "2027-01-02",
    capturedAt: "2027-01-02T00:06:00.000Z",
    source: "ibkr_live",
    nlv: 182776.29,
    cash: 46350.0,
    cashPct: 25.36,
    stockMv: 136309.13,
    unrealizedPnl: -14127.26,
    shortPuts: [],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 286.24, unrealizedPnl: -12400.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 239.46, unrealizedPnl: 3732.50 },
      { symbol: "NVDA", qty: 160, avg: 151.13, mark: 134.85, unrealizedPnl: -2604.91 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 181.52, unrealizedPnl: 675.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 29.05, unrealizedPnl: 16.27 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 77.57, unrealizedPnl: 6.72 },
    ],
    note: "早间实盘：NLV~18.28万 SGD；现金25.4%；无空头Put/备兑Call；AMAT亏损-12.4k；COHR股盈利+3.7k；NVDA亏损-2.6k；F&G Fear~41；Brent~90.3",
    brentPrice: 90.3,
    fearGreedIndex: 41,
    marketTrend: "震荡",
  },
  {
    id: "2027-01-01",
    capturedAt: "2027-01-01T00:08:00.000Z",
    source: "ibkr_live",
    nlv: 182887.80,
    cash: 46357.08,
    cashPct: 25.35,
    stockMv: 136416.91,
    unrealizedPnl: -14042.47,
    shortPuts: [],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 286.00, unrealizedPnl: -12424.06 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 238.70, unrealizedPnl: 3656.50 },
      { symbol: "NVDA", qty: 160, avg: 151.13, mark: 134.75, unrealizedPnl: -2620.91 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 181.42, unrealizedPnl: 659.67 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 29.05, unrealizedPnl: 16.27 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 77.43, unrealizedPnl: 5.74 },
    ],
    note: "早间实盘：NLV~18.29万 SGD；现金25.4%；无空头Put/备兑Call；AMAT亏损-12.4k；COHR股盈利+3.7k；NVDA亏损-2.6k；F&G Fear~41；Brent~90",
    brentPrice: 90,
    fearGreedIndex: 41,
    marketTrend: "震荡",
  },
  {
    id: "2026-12-31",
    capturedAt: "2026-12-31T00:06:00.000Z",
    source: "ibkr_live",
    nlv: 184419.1509,
    cash: 46307.0473,
    cashPct: 25.11,
    stockMv: 138001.77,
    unrealizedPnl: -12295.1,
    shortPuts: [],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 290.44, unrealizedPnl: -11980.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 243.10, unrealizedPnl: 4096.50 },
      { symbol: "NVDA", qty: 160, avg: 151.13, mark: 135.90, unrealizedPnl: -2436.91 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 182.40, unrealizedPnl: 807.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 29.41, unrealizedPnl: 52.27 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 80.30, unrealizedPnl: 25.37 },
    ],
    note: "早间实盘：NLV~18.44万 SGD；现金25.1%；无空头Put/备兑Call；AMAT亏损-12.0k；COHR股盈利+4.1k；NVDA亏损-2.4k；F&G Fear~44；Brent~85.5",
    brentPrice: 85.5,
    fearGreedIndex: 44,
    marketTrend: "震荡",
  },
  {
    id: "2026-12-30",
    capturedAt: "2026-12-30T00:07:00.000Z",
    source: "ibkr_live",
    nlv: 186609.7,
    cash: 46262.9303,
    cashPct: 24.79,
    stockMv: 140239.9,
    unrealizedPnl: -9913.69,
    shortPuts: [],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 297.51, unrealizedPnl: -11273.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 246.89, unrealizedPnl: 4475.50 },
      { symbol: "NVDA", qty: 160, avg: 151.13, mark: 139.53, unrealizedPnl: -1856.11 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 183.20, unrealizedPnl: 927.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 29.66, unrealizedPnl: 77.27 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 81.60, unrealizedPnl: 34.24 },
    ],
    note: "早间实盘：NLV~18.66万 SGD；现金24.8%；无空头Put/备兑Call；AMAT亏损-11.3k；COHR股盈利+4.5k；NVDA亏损-1.9k；F&G Neutral~50；Brent~88",
    brentPrice: 88,
    fearGreedIndex: 50,
    marketTrend: "震荡",
  },
  {
    id: "2026-12-29",
    capturedAt: "2026-12-29T00:07:00.000Z",
    source: "ibkr_live",
    nlv: 188875.7032,
    cash: 46252.3087,
    cashPct: 24.49,
    stockMv: 142529.98,
    unrealizedPnl: -7589.12,
    shortPuts: [],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 304.79, unrealizedPnl: -10545.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 253.25, unrealizedPnl: 5111.50 },
      { symbol: "NVDA", qty: 160, avg: 151.13, mark: 141.98, unrealizedPnl: -1464.11 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 183.32, unrealizedPnl: 945.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 29.51, unrealizedPnl: 62.27 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 81.80, unrealizedPnl: 35.61 },
    ],
    note: "早间实盘：NLV~18.89万 SGD；现金24.5%；无空头Put/备兑Call；AMAT亏损-10.5k；COHR股盈利+5.1k；NVDA亏损-1.5k；F&G Neutral~52；Brent~88",
    brentPrice: 88,
    fearGreedIndex: 52,
    marketTrend: "震荡",
  },
  {
    id: "2026-12-28",
    capturedAt: "2026-12-28T00:08:00.000Z",
    source: "ibkr_live",
    nlv: 188032.5586,
    cash: 46181.6546,
    cashPct: 24.56,
    stockMv: 141757.63,
    unrealizedPnl: -8132.0,
    shortPuts: [],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 297.60, unrealizedPnl: -11264.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 255.82, unrealizedPnl: 5368.50 },
      { symbol: "NVDA", qty: 160, avg: 151.13, mark: 142.19, unrealizedPnl: -1430.51 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 183.32, unrealizedPnl: 945.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 29.38, unrealizedPnl: 49.27 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 82.80, unrealizedPnl: 42.44 },
    ],
    note: "早间实盘：NLV~18.80万 SGD；现金24.6%；无空头Put/备兑Call；AMAT亏损-11.3k；COHR股盈利+5.4k；NVDA亏损-1.4k；F&G Neutral~54；Brent~88",
    brentPrice: 88,
    fearGreedIndex: 54,
    marketTrend: "震荡",
  },
  {
    id: "2026-12-26",
    capturedAt: "2026-12-26T00:06:00.000Z",
    source: "ibkr_live",
    nlv: 187488.1432,
    cash: 46170.5756,
    cashPct: 24.63,
    stockMv: 141224.32,
    unrealizedPnl: -8629.33,
    shortPuts: [],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 296.96, unrealizedPnl: -11328.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 255.35, unrealizedPnl: 5321.50 },
      { symbol: "NVDA", qty: 160, avg: 151.13, mark: 140.87, unrealizedPnl: -1641.71 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 183.32, unrealizedPnl: 945.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 29.38, unrealizedPnl: 49.27 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 83.00, unrealizedPnl: 43.81 },
    ],
    note: "早间实盘：NLV~18.75万 SGD；现金24.6%；NVDA 150P已行权（股仓160）；AMAT亏损-11.3k；COHR股盈利+5.3k；无空头Put/备兑Call；F&G Neutral~54；Brent~90.7",
    brentPrice: 90.7,
    fearGreedIndex: 54,
    marketTrend: "震荡",
  },
  {
    id: "2026-12-24",
    capturedAt: "2026-12-24T00:08:00.000Z",
    source: "ibkr_live",
    nlv: 189081.8207,
    cash: 65763.57,
    cashPct: 34.78,
    stockMv: 124442.21,
    unrealizedPnl: -7358.91,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 9.3173256,
        unrealizedPnl: -462.57946,
        legPct: -98.60,
        delta: null,
        spot: 140.70,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 303.50, unrealizedPnl: -10674.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 260.96, unrealizedPnl: 5882.57 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 140.70, unrealizedPnl: -1208.06 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 181.86, unrealizedPnl: 726.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 29.32, unrealizedPnl: 43.27 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 82.22, unrealizedPnl: 38.48 },
    ],
    note: "早间实盘：NLV~18.91万 SGD；现金34.8%；NVDA 150P 到期日 ITM 单腿约-99%；AMAT亏损-10.7k；COHR股盈利+5.9k；备兑Call无；F&G Neutral~49；Brent~90.5",
    brentPrice: 90.5,
    fearGreedIndex: 49,
    marketTrend: "震荡",
  },
  {
    id: "2026-12-23",
    capturedAt: "2026-12-23T00:07:00.000Z",
    source: "ibkr_live",
    nlv: 185995.8238,
    cash: 65737.902,
    cashPct: 35.34,
    stockMv: 121975.07,
    unrealizedPnl: -10403.68,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 14.7938442,
        unrealizedPnl: -1010.23132,
        legPct: -215.33,
        delta: null,
        spot: 136.35,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 301.50, unrealizedPnl: -10874.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 250.44, unrealizedPnl: 4830.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 136.35, unrealizedPnl: -1469.06 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 180.90, unrealizedPnl: 582.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 28.59, unrealizedPnl: -29.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 82.44, unrealizedPnl: 39.99 },
    ],
    note: "早间实盘：NLV~18.60万 SGD；现金35.3%；NVDA 150P ITM 单腿约-215%；AMAT亏损-10.9k；COHR股盈利+4.8k；备兑Call无；F&G Fear~44；Brent~93.9",
    brentPrice: 93.9,
    fearGreedIndex: 44,
    marketTrend: "震荡",
  },
  {
    id: "2026-12-22",
    capturedAt: "2026-12-22T00:07:00.000Z",
    source: "ibkr_live",
    nlv: 193861.4865,
    cash: 65747.2843,
    cashPct: 33.91,
    stockMv: 129126.41,
    unrealizedPnl: -2549.86,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 8.8426218,
        unrealizedPnl: -415.10908,
        legPct: -88.48,
        delta: null,
        spot: 141.80,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 315.39, unrealizedPnl: -9485.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 283.71, unrealizedPnl: 8157.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 141.80, unrealizedPnl: -1141.98 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 181.68, unrealizedPnl: 699.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 28.84, unrealizedPnl: -4.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 83.28, unrealizedPnl: 45.72 },
    ],
    note: "早间实盘：NLV~19.39万 SGD；现金33.9%；NVDA 150P ITM 单腿约-88%；AMAT亏损-9.5k；COHR股盈利+8.2k；备兑Call无；F&G Fear~40；Brent~90.7",
    brentPrice: 90.7,
    fearGreedIndex: 40,
    marketTrend: "震荡",
  },
  {
    id: "2026-12-21",
    capturedAt: "2026-12-21T00:08:00.000Z",
    source: "ibkr_live",
    nlv: 195567.8117,
    cash: 65812.7673,
    cashPct: 33.65,
    stockMv: 131036.48,
    unrealizedPnl: -1039.22,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 9.79212,
        unrealizedPnl: -510.0589,
        legPct: -108.72,
        delta: -0.8157,
        spot: 140.20,
      },
    ],
    coveredCalls: [],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.24, mark: 326.00, unrealizedPnl: -8424.05 },
      { symbol: "COHR", qty: 100, avg: 202.13, mark: 291.00, unrealizedPnl: 8886.50 },
      { symbol: "NVDA", qty: 60, avg: 160.83, mark: 140.20, unrealizedPnl: -1238.06 },
      { symbol: "VWRA", qty: 150, avg: 177.02, mark: 180.86, unrealizedPnl: 576.27 },
      { symbol: "SMERY", qty: 100, avg: 28.89, mark: 28.15, unrealizedPnl: -73.73 },
      { symbol: "IBKR", qty: 6.83, avg: 76.59, mark: 81.37, unrealizedPnl: 32.67 },
    ],
    note: "早间实盘：NLV~19.56万 SGD；现金33.7%；NVDA 150P ITM delta~-0.82 单腿约-109%；AMAT 280P已平仓；COHR股盈利+8.9k；AMAT亏损-8.4k；备兑Call无；F&G Fear~40；Brent~90.5",
    brentPrice: 90.5,
    fearGreedIndex: 40,
    marketTrend: "震荡",
  },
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
  }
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
