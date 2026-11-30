/**
 * IBKR live snapshot — positions + balances
 * source = ibkr_live
 * captured: 2026-11-30
 */
export const IBKR_SNAPSHOT = {
  source: "ibkr_live" as const,
  updatedAt: "2026-11-30T00:21:00.000Z",
  baseCurrency: "SGD",
  positions: [
    { contract_id: 266093, contract_description: "AMAT", position: 100.0, market_price: 326.26000975, market_value: 32626.000975, currency: "USD", average_price: 410.240465, unrealized_pnl: -8398.045525, daily_pnl: 422.0001205, asset_class: "STK" },
    { contract_id: 584127832, contract_description: "COHR", position: 100.0, market_price: 236.0, market_value: 23600.0, currency: "USD", average_price: 202.134966, unrealized_pnl: 3386.5034, daily_pnl: 1221.0006714, asset_class: "STK" },
    { contract_id: 943797844, contract_description: "COHR Dec24'26 310 CALL @AMEX", position: -1.0, market_price: 2.1371901, market_value: -213.71901, currency: "USD", average_price: 4.299551, unrealized_pnl: 216.23609, daily_pnl: -112.31901, asset_class: "OPT" },
    { contract_id: 43645865, contract_description: "IBKR", position: 6.8302, market_price: 78.23000335, market_value: 534.32656888, currency: "USD", average_price: 76.58633715, unrealized_pnl: 11.22656888, daily_pnl: -7.0E-8, asset_class: "STK" },
    { contract_id: 9408, contract_description: "MCD", position: 100.0, market_price: 282.6199951, market_value: 28261.99951, currency: "USD", average_price: 280.300363, unrealized_pnl: 231.96321, daily_pnl: -1.7E-6, asset_class: "STK" },
    { contract_id: 4815747, contract_description: "NVDA", position: 60.0, market_price: 151.1300049, market_value: 9067.800294, currency: "USD", average_price: 160.83434, unrealized_pnl: -582.260106, daily_pnl: 38.3999644, asset_class: "STK" },
    { contract_id: 942243853, contract_description: "NVDA Dec24'26 150 PUT @AMEX", position: -1.0, market_price: 10.7599001, market_value: -1075.99001, currency: "USD", average_price: 4.691531, unrealized_pnl: -606.83691, daily_pnl: 132.44999, asset_class: "OPT" },
    { contract_id: 850786702, contract_description: "SMERY @PINK", position: 100.0, market_price: 26.22999955, market_value: 2622.999955, currency: "USD", average_price: 28.887306, unrealized_pnl: -265.730645, daily_pnl: 44.999955, asset_class: "STK" },
    { contract_id: 375855577, contract_description: "VWRA @LSEETF", position: 150.0, market_price: 180.97999575, market_value: 27146.9993625, currency: "USD", average_price: 177.01818133, unrealized_pnl: 594.2721625, daily_pnl: -6.375E-4, asset_class: "STK" },
  ],
  balances: [
    { currency: "BASE", cash_balance: 26961.2605, settled_cash: 26961.2605, net_liquidation_value: 183075.7833, stock_market_value: 157596.4, unrealized_pnl: -9286.78, realized_pnl: 0.0, exchange_rate: 1.0 },
    { currency: "SGD", cash_balance: 30.49, settled_cash: 30.49, net_liquidation_value: 30.49, stock_market_value: 0.0, unrealized_pnl: 0.0, realized_pnl: 0.0, exchange_rate: 1.0 },
    { currency: "USD", cash_balance: 20865.21, settled_cash: 20865.21, net_liquidation_value: 141818.3891, stock_market_value: 122101.29, unrealized_pnl: -7195.14, realized_pnl: 0.0, exchange_rate: 1.2907021 },
  ],
  summary: {
    currency: "SGD",
    net_liquidation: 183075.78,
    equity_with_loan_value: 183075.78,
    buying_power: null,
    gross_position_value: 157596.4,
    total_cash_value: 26961.26,
    available_funds: null,
    initial_margin: null,
    maintenance_margin: null,
    excess_liquidity: null,
    dividends: 0.0,
    leverage: "0.86",
  },
};
