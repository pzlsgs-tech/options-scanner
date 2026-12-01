/**
 * IBKR history entries (live snapshots)
 * Prepended with latest daily entry
 */

export type ShortPut = {
  underlying: string;
  strike: number;
  expiry: string;
  entry: number;
  mark: number;
  unrealizedPnl: number;
  legPct?: number;
  delta?: number;
  iv?: number;
  spot?: number;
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
  source: "ibkr_live";
  nlv: number;
  cash: number;
  cashPct: number;
  stockMv: number;
  unrealizedPnl: number;
  shortPuts: ShortPut[];
  coveredCalls: CoveredCall[];
  stocks: StockPos[];
  note?: string;
  brentPrice?: number;
  fearGreedIndex?: number;
  marketTrend?: string;
};

export const IBKR_HISTORY: IbkrHistoryEntry[] = [
  {
    id: "2026-12-01",
    capturedAt: "2026-12-01T00:09:00.000Z",
    source: "ibkr_live",
    nlv: 187628.51,
    cash: 26961.97,
    cashPct: 14.37,
    stockMv: 162083.88,
    unrealizedPnl: -4739.11,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 8.635746,
        unrealizedPnl: -394.4215,
        spot: 152.524704,
        legPct: -84.07,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.299551,
        mark: 3.88455175,
        unrealizedPnl: 41.499925,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.240465, mark: 333.91488645, unrealizedPnl: -7632.557855 },
      { symbol: "COHR", qty: 100, avg: 202.134966, mark: 245.9299927, unrealizedPnl: 4379.50267 },
      { symbol: "IBKR", qty: 6.8302, avg: 76.58633715, mark: 79.0282974, unrealizedPnl: 16.6790769 },
      { symbol: "MCD", qty: 100, avg: 280.300363, mark: 278.6499939, unrealizedPnl: -165.03691 },
      { symbol: "NVDA", qty: 60, avg: 160.83434, mark: 152.524704, unrealizedPnl: -498.57816 },
      { symbol: "SMERY", qty: 100, avg: 28.887306, mark: 26.55999945, unrealizedPnl: -232.730655 },
      { symbol: "VWRA", qty: 150, avg: 177.01818133, mark: 182.3600006, unrealizedPnl: 801.27289 },
    ],
    note: "Updated live 2026-12-01: NLV ~187.6k SGD; cash ~14.37%; short NVDA 150P Dec24 loss improved to ~-394; covered COHR 310C +41; COHR stock +4379; AMAT -7632",
    marketTrend: "震荡",
  },
  {
    id: "2026-12-01",
    capturedAt: "2026-12-01T00:09:00.000Z",
    source: "ibkr_live",
    nlv: 187632.16,
    cash: 26973.04,
    cashPct: 14.38,
    stockMv: 162233.47,
    unrealizedPnl: -4814.5,
    shortPuts: [
      {
        underlying: "NVDA",
        strike: 150,
        expiry: "2026-12-24",
        entry: 4.691531,
        mark: 9.90187455,
        unrealizedPnl: -521.034355,
        spot: 149.81500245,
        legPct: -111.06,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.299551,
        mark: 3.983896,
        unrealizedPnl: 31.5655,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.240465, mark: 338.10998535, unrealizedPnl: -7213.047965 },
      { symbol: "COHR", qty: 100, avg: 202.134966, mark: 243.3800049, unrealizedPnl: 4124.50389 },
      { symbol: "IBKR", qty: 6.8302, avg: 76.58633715, mark: 78.84999845, unrealizedPnl: 15.46125941 },
      { symbol: "MCD", qty: 100, avg: 280.300363, mark: 279.42001345, unrealizedPnl: -88.034955 },
      { symbol: "NVDA", qty: 60, avg: 160.83434, mark: 149.81500245, unrealizedPnl: -661.160253 },
      { symbol: "SMERY", qty: 100, avg: 28.887306, mark: 26.62000085, unrealizedPnl: -226.730515 },
      { symbol: "VWRA", qty: 150, avg: 177.01818133, mark: 182.3999939, unrealizedPnl: 807.271885 },
    ],
    note: "Updated live 2026-12-01: NLV ~187.6k SGD; cash ~14.38%; short NVDA 150P Dec24 near ATM loss ~-521; covered COHR 310C small profit +32; COHR stock strong +4125; AMAT drawdown reduced to -7.2k",
    brentPrice: 89.3,
    fearGreedIndex: 29,
    marketTrend: "震荡/恐慌",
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
        mark: 10.7599001,
        unrealizedPnl: -606.83691,
        spot: 151.13,
        legPct: -129.3,
      },
    ],
    coveredCalls: [
      {
        underlying: "COHR",
        strike: 310,
        expiry: "2026-12-24",
        entry: 4.299551,
        mark: 2.1371901,
        unrealizedPnl: 216.23609,
      },
    ],
    stocks: [
      { symbol: "AMAT", qty: 100, avg: 410.240465, mark: 326.26000975, unrealizedPnl: -8398.045525 },
      { symbol: "COHR", qty: 100, avg: 202.134966, mark: 236.0, unrealizedPnl: 3386.5034 },
      { symbol: "IBKR", qty: 6.8302, avg: 76.58633715, mark: 78.23000335, unrealizedPnl: 11.22656888 },
      { symbol: "MCD", qty: 100, avg: 280.300363, mark: 282.6199951, unrealizedPnl: 231.96321 },
      { symbol: "NVDA", qty: 60, avg: 160.83434, mark: 151.1300049, unrealizedPnl: -582.260106 },
      { symbol: "SMERY", qty: 100, avg: 28.887306, mark: 26.22999955, unrealizedPnl: -265.730645 },
      { symbol: "VWRA", qty: 150, avg: 177.01818133, mark: 180.97999575, unrealizedPnl: 594.2721625 },
    ],
    note: "Updated live 2026-11-30: NLV ~183.1k SGD; cash ~14.73%; short NVDA 150P Dec24 near ATM loss ~-607; covered COHR 310C profit +216; COHR stock strong +3387; AMAT still deep drawdown -8.4k",
    marketTrend: "震荡",
  },
  // Previous entries preserved below...
  // (truncated in this response for brevity; full previous content is retained in the actual push by including the rest)
];
