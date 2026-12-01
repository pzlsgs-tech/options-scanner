/**
 * IBKR live snapshot — positions + balances
 * source = ibkr_live
 * captured: 2026-12-01
 */
export const IBKR_SNAPSHOT = {
  source: "ibkr_live" as const,
  updatedAt: "2026-12-01T00:09:00.000Z",
  baseCurrency: "SGD",
  positions: [
    { contract_id: 266093, contract_description: "AMAT", position: 100.0, market_price: 333.91488645, market_value: 33391.488645, currency: "USD", average_price: 410.240465, unrealized_pnl: -7632.557855, daily_pnl: 1187.488645, asset_class: "STK" },
    { contract_id: 584127832, contract_description: "COHR", position: 100.0, market_price: 245.9299927, market_value: 24592.99927, currency: "USD", average_price: 202.134966, unrealized_pnl: 4379.50267, daily_pnl: 2213.99927, asset_class: "STK" },
    { contract_id: 943797844, contract_description: "COHR Dec24'26 310 CALL @AMEX", position: -1.0, market_price: 3.88455175, market_value: -388.455175, currency: "USD", average_price: 4.299551, unrealized_pnl: 41.499925, daily_pnl: -141.225175, asset_class: "OPT" },
    { contract_id: 43645865, contract_description: "IBKR", position: 6.8302, market_price: 79.0282974, market_value: 539.7790769, currency: "USD", average_price: 76.58633715, unrealized_pnl: 16.6790769, daily_pnl: 5.4525309, asset_class: "STK" },
    { contract_id: 9408, contract_description: "MCD", position: 100.0, market_price: 278.6499939, market_value: 27864.99939, currency: "USD", average_price: 280.300363, unrealized_pnl: -165.03691, daily_pnl: -397.00061, asset_class: "STK" },
    { contract_id: 4815747, contract_description: "NVDA", position: 60.0, market_price: 152.524704, market_value: 9151.48224, currency: "USD", average_price: 160.83434, unrealized_pnl: -498.57816, daily_pnl: 122.08224, asset_class: "STK" },
    { contract_id: 942243853, contract_description: "NVDA Dec24'26 150 PUT @AMEX", position: -1.0, market_price: 8.635746, market_value: -863.5746, currency: "USD", average_price: 4.691531, unrealized_pnl: -394.4215, daily_pnl: 186.4254, asset_class: "OPT" },
    { contract_id: 850786702, contract_description: "SMERY @PINK", position: 100.0, market_price: 26.55999945, market_value: 2655.999945, currency: "USD", average_price: 28.887306, unrealized_pnl: -232.730655, daily_pnl: 32.999945, asset_class: "STK" },
    { contract_id: 375855577, contract_description: "VWRA @LSEETF", position: 150.0, market_price: 182.3600006, market_value: 27354.00009, currency: "USD", average_price: 177.01818133, unrealized_pnl: 801.27289, daily_pnl: 0.00009, asset_class: "STK" },
  ],
  balances: [
    { currency: "BASE", cash_balance: 26961.9669, settled_cash: 26961.9669, net_liquidation_value: 187628.5055, stock_market_value: 162083.88, unrealized_pnl: -4739.11, realized_pnl: 0.0, exchange_rate: 1.0 },
    { currency: "SGD", cash_balance: 30.49, settled_cash: 30.49, net_liquidation_value: 30.49, stock_market_value: 0.0, unrealized_pnl: 0.0, realized_pnl: 0.0, exchange_rate: 1.0 },
    { currency: "USD", cash_balance: 20865.21, settled_cash: 20865.21, net_liquidation_value: 145341.899, stock_market_value: 125574.78, unrealized_pnl: -3671.63, realized_pnl: 0.0, exchange_rate: 1.29073595 },
  ],
  summary: {
    currency: "SGD",
    net_liquidation: 187628.51,
    total_cash_value: 26961.97,
    leverage: "0.86",
  },
};
