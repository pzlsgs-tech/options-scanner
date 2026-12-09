/**
 * IBKR portfolio snapshot — single source of truth for all tabs/APIs.
 * Rule: every「更新持仓」MUST overwrite this from live IBKR positions+balances first.
 * captured: 2026-12-09 ~08:08 SGT
 */

import { ACCOUNT_RULES } from "./rules";
import { computeChainTakeProfit } from "./chain";

export type IbkrPosition = {
  symbol: string;
  description: string;
  assetClass: "STK" | "OPT";
  position: number;
  marketPrice: number;
  marketValue: number;
  averagePrice: number;
  unrealizedPnl: number;
  dailyPnl: number;
  right?: "P" | "C";
  strike?: number;
  expiry?: string;
  underlying?: string;
  delta?: number | null;
  iv?: number | null;
  spot?: number | null;
};

export type IbkrBalances = {
  netLiquidation: number;
  cashBalance: number;
  stockMarketValue: number;
  unrealizedPnl: number;
  cashPct: number;
  currency: string;
};

export type IbkrSectorAlloc = {
  name: string;
  nav: number;
  weight: number;
  side: "long" | "short";
};

export type IbkrSnapshot = {
  updatedAt: string;
  source: "ibkr_live" | "manual";
  positions: IbkrPosition[];
  balances: IbkrBalances;
  sectors: IbkrSectorAlloc[];
};

export function parseOptionDescription(desc: string): {
  underlying: string;
  right: "P" | "C";
  strike: number;
  expiry: string;
} | null {
  const m = desc.match(
    /^([A-Z.]+)\s+([A-Za-z]{3})(\d{1,2})'(\d{2})\s+(\d+(?:\.\d+)?)\s+(PUT|CALL)/i
  );
  if (!m) return null;
  const months: Record<string, string> = {
    Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
    Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
  };
  const mon = months[m[2]] || "01";
  const day = m[3].padStart(2, "0");
  const year = `20${m[4]}`;
  return {
    underlying: m[1].toUpperCase(),
    right: m[6].toUpperCase().startsWith("P") ? "P" : "C",
    strike: Number(m[5]),
    expiry: `${year}-${mon}-${day}`,
  };
}

function daysToExpiry(expiry: string): number {
  const t = Date.parse(expiry + "T21:00:00Z");
  if (Number.isNaN(t)) return 90;
  return Math.max(0, Math.round((t - Date.now()) / 86400000));
}

/** Snapshot 2026-12-09 morning: IBKR live */
export const IBKR_SNAPSHOT: IbkrSnapshot = {
  updatedAt: "2026-12-09T00:08:00.000Z",
  source: "ibkr_live",
  positions: [
    {
      symbol: "AMAT",
      description: "AMAT",
      assetClass: "STK",
      position: 100,
      marketPrice: 315.0,
      marketValue: 31500.0,
      averagePrice: 410.240465,
      unrealizedPnl: -9524.0465,
      dailyPnl: 294.0,
    },
    {
      symbol: "COHR",
      description: "COHR",
      assetClass: "STK",
      position: 100,
      marketPrice: 227.3171997,
      marketValue: 22731.71997,
      averagePrice: 202.134966,
      unrealizedPnl: 2518.22337,
      dailyPnl: -1163.28003,
    },
    {
      symbol: "COHR",
      description: "COHR Dec24'26 310 CALL @AMEX",
      assetClass: "OPT",
      position: -1,
      marketPrice: 1.82979395,
      marketValue: -182.979395,
      averagePrice: 4.299551,
      unrealizedPnl: 246.975705,
      dailyPnl: 92.400605,
      right: "C",
      strike: 310,
      expiry: "2026-12-24",
      underlying: "COHR",
      delta: null,
      iv: null,
      spot: 227.32,
    },
    {
      symbol: "IBKR",
      description: "IBKR",
      assetClass: "STK",
      position: 6.8302,
      marketPrice: 77.90000155,
      marketValue: 532.07259059,
      averagePrice: 76.58633715,
      unrealizedPnl: 8.97259059,
      dailyPnl: 14.61663859,
    },
    {
      symbol: "NVDA",
      description: "NVDA",
      assetClass: "STK",
      position: 60,
      marketPrice: 129.8600006,
      marketValue: 7791.600036,
      averagePrice: 160.83434,
      unrealizedPnl: -1858.460364,
      dailyPnl: -60.599964,
    },
    {
      symbol: "NVDA",
      description: "NVDA Dec24'26 150 PUT @AMEX",
      assetClass: "OPT",
      position: -1,
      marketPrice: 21.80090715,
      marketValue: -2180.090715,
      averagePrice: 4.691531,
      unrealizedPnl: -1710.937615,
      dailyPnl: -58.260715,
      right: "P",
      strike: 150,
      expiry: "2026-12-24",
      underlying: "NVDA",
      delta: null,
      iv: null,
      spot: 129.86,
    },
    {
      symbol: "SMERY",
      description: "SMERY @PINK",
      assetClass: "STK",
      position: 100,
      marketPrice: 27.7900009,
      marketValue: 2779.00009,
      averagePrice: 28.887306,
      unrealizedPnl: -109.73051,
      dailyPnl: 20.00009,
    },
    {
      symbol: "VWRA",
      description: "VWRA @LSEETF",
      assetClass: "STK",
      position: 150,
      marketPrice: 180.5,
      marketValue: 27075.0,
      averagePrice: 177.01818133,
      unrealizedPnl: 522.2728,
      dailyPnl: 0.0,
    },
  ],
  balances: {
    netLiquidation: 181158.87,
    cashBalance: 64407.95,
    stockMarketValue: 119587.38,
    unrealizedPnl: -12720.02,
    cashPct: 35.55,
    currency: "BASE",
  },
  sectors: [
    { name: "Cash", nav: 64408, weight: 0.356, side: "long" },
    { name: "Technology", nav: 62024, weight: 0.342, side: "long" },
    { name: "Broad", nav: 27075, weight: 0.149, side: "long" },
    { name: "Energy", nav: 2779, weight: 0.015, side: "long" },
    { name: "Financials", nav: 532, weight: 0.003, side: "long" },
    { name: "Short options", nav: -2363, weight: 1.0, side: "short" },
  ],
};

export function getHeldSymbols(snapshot: IbkrSnapshot = IBKR_SNAPSHOT): string[] {
  const set = new Set<string>();
  for (const p of snapshot.positions) {
    if (p.assetClass === "STK") set.add(p.symbol);
    if (p.assetClass === "OPT" && p.underlying) set.add(p.underlying);
    else if (p.assetClass === "OPT") set.add(p.symbol);
  }
  return Array.from(set);
}

export function getShortPuts(snapshot: IbkrSnapshot = IBKR_SNAPSHOT) {
  return snapshot.positions
    .filter((p) => p.assetClass === "OPT" && p.right === "P" && p.position < 0)
    .map((p) => ({
      ...p,
      underlying: p.underlying || p.symbol,
      dte: p.expiry ? daysToExpiry(p.expiry) : 90,
      profitPctOfCredit:
        p.averagePrice > 0
          ? p.unrealizedPnl / (Math.abs(p.averagePrice) * 100 * Math.abs(p.position))
          : 0,
      remainingPremiumRatio:
        p.averagePrice > 0 ? p.marketPrice / p.averagePrice : 1,
    }));
}

export function getCoveredCalls(snapshot: IbkrSnapshot = IBKR_SNAPSHOT) {
  return snapshot.positions
    .filter((p) => p.assetClass === "OPT" && p.right === "C" && p.position < 0)
    .map((p) => ({
      ...p,
      underlying: p.underlying || p.symbol,
      dte: p.expiry ? daysToExpiry(p.expiry) : 90,
      profitPctOfCredit:
        p.averagePrice > 0
          ? p.unrealizedPnl / (Math.abs(p.averagePrice) * 100 * Math.abs(p.position))
          : 0,
    }));
}

export function getStockPositions(snapshot: IbkrSnapshot = IBKR_SNAPSHOT) {
  return snapshot.positions.filter((p) => p.assetClass === "STK");
}

export function assignmentCashRequired(snapshot: IbkrSnapshot = IBKR_SNAPSHOT): number {
  return getShortPuts(snapshot).reduce(
    (sum, p) => sum + (p.strike || 0) * 100 * Math.abs(p.position),
    0
  );
}

export function portfolioRiskFlags(snapshot: IbkrSnapshot = IBKR_SNAPSHOT) {
  const flags: string[] = [];
  const { balances, sectors } = snapshot;
  const limits = {
    maxSectorPct: ACCOUNT_RULES.maxSectorPct,
    maxSinglePct: ACCOUNT_RULES.maxSingleMarginPct,
    minCashPct: ACCOUNT_RULES.minCashPct,
  };

  if (balances.cashPct < limits.minCashPct) {
    flags.push(`现金占比 ${
balances.cashPct.toFixed(1)}% < 目标 ${
limits.minCashPct}%`);
  }

  const assignCash = assignmentCashRequired(snapshot);
  if (assignCash > 0 && balances.cashBalance < assignCash) {
    flags.push(
      `行权现金不足：空头 Put 全行权需约 $$${assignCash.toLocaleString()}，当前现金 $$${balances.cashBalance.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
    );
  } else if (assignCash > 0) {
    flags.push(
      `行权现金：全行权约需 $$${assignCash.toLocaleString()}，当前现金 $$${balances.cashBalance.toLocaleString(undefined, { maximumFractionDigits: 0 })}（覆盖）`
    );
  }

  for (const s of sectors.filter((x) => x.side === "long" && x.name !== "Cash")) {
    if (s.weight * 100 > limits.maxSectorPct) {
      flags.push(`行业 ${
s.name} 占比 ${
(s.weight * 100).toFixed(1)}% > ${
limits.maxSectorPct}%`);
    }
  }

  const shorts = getShortPuts(snapshot);
  const ccs = getCoveredCalls(snapshot);
  if (shorts.length >= 3) {
    flags.push(`已有 ${
shorts.length} 张空头 Put（主题偏集中）`);
  } else if (shorts.length === 0) {
    flags.push("当前无空头 Put — 可按纪律评估 1 个 CSP（需先恢复现金缓冲）");
  }
  if (ccs.length > 0) {
    flags.push(`备兑 Call ${
ccs.length} 张：${ccs.map((c) => c.underlying).join(", ")}`);
  }

  const chainHits: string[] = [];
  for (const p of shorts) {
    const chain = computeChainTakeProfit({
      underlying: p.underlying,
      currentPremium: p.marketPrice,
      position: p.position,
    });
    if (chain?.takeProfitHit) chainHits.push(p.underlying);
  }
  if (chainHits.length > 0) {
    flags.push(`链级止盈：${chainHits.join(", ")} 已达链累计净权利金 ${ACCOUNT_RULES.takeProfitPctOfChainNet}%`);
  } else if (shorts.length > 0) {
    flags.push("主止盈=链累计净权利金 50%：当前空头 Put 均未达链目标平仓价");
  }

  return { flags, limits, cashPct: balances.cashPct, nlv: balances.netLiquidation, assignCash };
}
