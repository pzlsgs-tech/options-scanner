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
    { contract_id: 266093, contract_description: "AMAT", position: 100.0, market_price: 338.10998535, market_value: 33810.998535, currency: "USD", average_price: 410.240465, unrealized_pnl: -7213.047965, daily_pnl: 1606.998535, asset_class: "STK" },
    { contract_id: 584127832, contract_description: "COHR", position: 100.0, market_price: 243.3800049, market_value: 24338.00049, currency: "USD", average_price: 202.134966, unrealized_pnl: 4124.50389, daily_pnl: 1959.00049, asset_class: "STK" },
    { contract_id: 943797844, contract_description: "COHR Dec24'26 310 CALL @AMEX", position: -1.0, market_price: 3.983896, market_value: -398.3896, currency: "USD", average_price: 4.299551, unrealized_pnl: 31.5655, daily_pnl: -151.1596, asset_class: "OPT" },
    { contract_id: 43645865, contract_description: "IBKR", position: 6.8302, market_price: 78.84999845, market_value: 538.56125941, currency: "USD", average_price: 76.58633715, unrealized_pnl: 15.46125941, daily_pnl: 4.23471341, asset_class: "STK" },
    { contract_id: 9408, contract_description: "MCD", position: 100.0, market_price: 279.42001345, market_value: 27942.001345, currency: "USD", average_price: 280.300363, unrealized_pnl: -88.034955, daily_pnl: -319.998655, asset_class: "STK" },
    { contract_id: 4815747, contract_description: "NVDA", position: 60.0, market_price: 149.81500245, market_value: 8988.900147, currency: "USD", average_price: 160.83434, unrealized_pnl: -661.160253, daily_pnl: -40.499853, asset_class: "STK" },
    { contract_id: 942243853, contract_description: "NVDA Dec24'26 150 PUT @AMEX", position: -1.0, market_price: 9.90187455, market_value: -990.187455, currency: "USD", average_price: 4.691531, unrealized_pnl: -521.034355, daily_pnl: 59.812545, asset_class: "OPT" },
    { contract_id: 850786702, contract_description: "SMERY @PINK", position: 100.0, market_price: 26.62000085, market_value: 2662.000085, currency: "USD", average_price: 28.887306, unrealized_pnl: -226.730515, daily_pnl: 39.000085, asset_class: "STK" },
    { contract_id: 375855577, contract_description: "VWRA @LSEETF", position: 150.0, market_price: 182.3999939, market_value: 27359.999085, currency: "USD", average_price: 177.01818133, unrealized_pnl: 807.271885, daily_pnl: 212.999085, asset_class: "STK" },
  ],
  balances: [
    { currency: "BASE", cash_balance: 26973.0355, settled_cash: 26973.0355, net_liquidation_value: 187632.159, stock_market_value: 162233.47, unrealized_pnl: -4814.5, realized_pnl: 0.0, exchange_rate: 1.0 },
    { currency: "SGD", cash_balance: 30.49, settled_cash: 30.49, net_liquidation_value: 30.49, stock_market_value: 0.0, unrealized_pnl: 0.0, realized_pnl: 0.0, exchange_rate: 1.0 },
    { currency: "USD", cash_balance: 20865.21, settled_cash: 20865.21, net_liquidation_value: 145285.0186, stock_market_value: 125639.03, unrealized_pnl: -3728.51, realized_pnl: 0.0, exchange_rate: 1.29126645 },
  ],
  summary: {
    currency: "SGD",
    net_liquidation: 187632.16,
    equity_with_loan_value: 187632.16,
    buying_power: 940678.36,
    gross_position_value: 164021.17,
    total_cash_value: 26973.04,
    available_funds: 141101.75,
    initial_margin: 46530.41,
    maintenance_margin: 42355.7,
    excess_liquidity: 145276.46,
    dividends: 0.0,
    leverage: "0.87",
  },
};
