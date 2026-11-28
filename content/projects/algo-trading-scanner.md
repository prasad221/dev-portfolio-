---
title: "Algorithmic Trading Scanner & Alert System"
description: "High-frequency paper trading scanner evaluating EMA200 & Bollinger Bands indicators with real-time Telegram signal dispatch."
date: "2026-10-15"
tags: ["Python", "Streamlit", "Docker", "FastAPI", "Telegram Bot"]
featured: true
githubUrl: "https://github.com/example/algo-trading-scanner"
demoUrl: "https://algo-scanner-demo.vercel.app"
thumbnail: "chart-preview.png"
---

## Overview

A robust automated paper-trading analytics dashboard and signal detection engine. It continuously tracks asset tickers, calculates quantitative technical indicators, and notifies traders with sub-second latency.

### Key Features

- **Automated Indicator Computation**: Evaluates EMA-200 trend filtration and Bollinger Bands contraction/expansion scoring.
- **Telegram Notification Bridge**: Instant buy/sell alerts dispatched to private channels with entry, stop loss, and target levels.
- **Real-Time Interactive Dashboard**: Built with Streamlit and TradingView lightweight charts for live performance tracking.
- **Zero-Latency In-Memory Caching**: Minimizes redundant API requests against live exchange sockets.

### Architecture

```
[ Market Feed API ] ---> [ Indicator Pipeline (EMA/BB) ] ---> [ Signal Trigger Engine ]
                                                                     |
                                             +-----------------------+-----------------------+
                                             |                                               |
                                    [ Telegram Alert Bot ]                         [ Streamlit Dashboard ]
```

### Impact & Results

Achieved over 30 days of continuous automated runtime with 99.9% uptime, processing market spikes with zero lost signals.
