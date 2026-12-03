# KalshiTradingView

Read-only second-continuation breakout research terminal for KXBTC15M.

## Start (Node.js 20+)

```powershell
node market.test.cjs
node server.cjs
```

Open http://127.0.0.1:8765. Keep the terminal running. No npm install or credentials required.

- Coinbase spot BTC-USD trade WebSocket; 1s/5s/15s/1m OHLCV candles from connection onward.
- Kalshi production public REST: official floor strike, active ticker, YES/NO bid and ask, volume, open interest, actual countdown. Poll approximately every two seconds, with timeout, failure backoff, stale-data gating and automatic rollover.
- Strike line, price distance, independent LuxAlgo-inspired confirmed fractal structure, second BOS paper entry, opposing break paper exit, optional hold mode and CSV journal.
- Coinbase is a proxy, NOT Kalshi's BRTI settlement index. Authenticated BRTI feed not implemented.
- Signals are unvalidated technical hypotheses, not probabilities or positive-EV recommendations. No automatic orders, account access, fee model, or fill simulation. Disconnects can reset paper tracking. Missing data is not fabricated.

Sources: https://docs.kalshi.com/api-reference/market/get-markets ; https://docs.kalshi.com/getting_started/quick_start_market_data ; https://docs.kalshi.com/websockets/cfbenchmarks-value ; https://www.tradingview.com/script/ZpHqSrBK-Market-Structure-CHoCH-BOS-Fractal-LuxAlgo/ ; https://help.coinbase.com/en/developer-platform/websocket-feeds/exchange

Independent implementation, not affiliated with LuxAlgo, Kalshi or TradingView. Reference indicator CC BY-NC-SA 4.0; private research use.
