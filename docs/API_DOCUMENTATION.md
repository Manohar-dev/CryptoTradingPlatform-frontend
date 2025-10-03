# Cryptocurrency Price Chart API Documentation

## Overview

This API provides endpoints for fetching cryptocurrency price data for line charts and candlestick charts on individual coin pages. The coin symbol is determined from the current page context (e.g., `/currencies/ethereum/` page loads ETH data).

## Base URL

```
https://api.liklot.com/api/v1
```

## Authentication

All requests require an API key header:
```
// I think no authentication is needed and hence no bearer is needed, talk to manu once 
Authorization: Bearer <your-api-key> 
```

## Rate Limits

| Endpoint Type | Requests per Minute | Notes |
|---------------|-------------------|-------|
| Historical Data (`/line`, `/candles`) | 60 | For chart data |
| Latest Price (`/latest`) | 720 | Optimized for 5-second polling |
| Volume History | 60 | For volume overlay |

## Supported Time Intervals

| Interval | Description | Max Historical Data |
|----------|-------------|-------------------|
| `1m` | 1 minute | 30 days |
| `5m` | 5 minutes | 60 days |
| `15m` | 15 minutes | 90 days |
| `30m` | 30 minutes | 180 days |
| `1h` | 1 hour | 1 year |
| `4h` | 4 hours | 2 years |
| `1d` | 1 day | 5 years |
| `1w` | 1 week | All time |

## Endpoints

### 1. Line Chart Data

**GET** `/price/line`

Retrieves time series price data optimized for line chart visualization.

#### Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `symbol` | string | No | Current page coin | Cryptocurrency symbol |
| `interval` | string | No | `"1h"` | Time interval |
| `from` | integer | No | 7 days ago | Start timestamp (Unix seconds) |
| `to` | integer | No | now | End timestamp (Unix seconds) |
| `limit` | integer | No | 1000 | Maximum data points (1-5000) |
| `currency` | string | No | `"USD"` | Base currency for pricing |

#### Example Request

```http
GET /api/v1/price/line?symbol=ETH&interval=1h&from=1695600000&to=1695686400&currency=USD
```

#### Response Schema

```json
{
  "success": boolean,
  "data": {
    "symbol": string,
    "currency": string,
    "interval": string,
    "metadata": {
      "totalPoints": integer,
      "firstTimestamp": integer,
      "lastTimestamp": integer,
      "priceChange24h": number,
      "priceChangePercent24h": number,
      "volume24h": number,
      "marketCap": number
    },
    "prices": [
      {
        "timestamp": integer,
        "price": number,
        "volume": number
      }
    ]
  },
  "timestamp": integer
}
```

### 2. Candlestick Chart Data

**GET** `/price/candles`

Retrieves OHLCV (Open, High, Low, Close, Volume) data for candlestick chart visualization.

#### Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `symbol` | string | Yes | - | Cryptocurrency symbol |
| `interval` | string | No | `"1h"` | Time interval |
| `from` | integer | No | 7 days ago | Start timestamp (Unix seconds) |
| `to` | integer | No | now | End timestamp (Unix seconds) |
| `limit` | integer | No | 1000 | Maximum candles (1-5000) |
| `currency` | string | No | `"USD"` | Base currency for pricing |

#### Example Request

```http
GET /api/v1/price/candles?symbol=BTC&interval=4h&from=1695600000&to=1695686400&currency=USD
```

#### Response Schema

```json
{
  "success": boolean,
  "data": {
    "symbol": string,
    "currency": string,
    "interval": string,
    "metadata": {
      "totalCandles": integer,
      "firstTimestamp": integer,
      "lastTimestamp": integer,
      "priceChange24h": number,
      "priceChangePercent24h": number,
      "volume24h": number,
      "marketCap": number,
      "high24h": number,
      "low24h": number
    },
    "candles": [
      {
        "timestamp": integer,
        "open": number,
        "high": number,
        "low": number,
        "close": number,
        "volume": number,
        "closeTime": integer
      }
    ]
  },
  "timestamp": integer
}
```

### 3. Latest Price Data (Real-time)

**GET** `/price/latest`

Retrieves the most current price data optimized for frequent polling (every 5 seconds).

#### Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `symbol` | string | Yes | - | Cryptocurrency symbol |
| `currency` | string | No | `"USD"` | Base currency for pricing |
| `include_volume` | boolean | No | true | Include volume data |
| `include_change` | boolean | No | true | Include 24h change data |

#### Example Request

```http
GET /api/v1/price/latest?symbol=BTC&currency=USD&include_volume=true&include_change=true
```

#### Response Schema

```json
{
  "success": boolean,
  "data": {
    "symbol": string,
    "currency": string,
    "price": number,
    "timestamp": integer,
    "volume24h": number,
    "volumeChange24h": number,
    "priceChange24h": number,
    "priceChangePercent24h": number,
    "high24h": number,
    "low24h": number,
    "marketCap": number,
    "lastUpdated": integer
  },
  "timestamp": integer
}
```

### 4. Historical Volume Data

**GET** `/volume/history`

Retrieves historical volume data for volume overlay charts.

#### Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `symbol` | string | Yes | - | Cryptocurrency symbol |
| `interval` | string | No | `"1h"` | Time interval |
| `from` | integer | No | 7 days ago | Start timestamp |
| `to` | integer | No | now | End timestamp |
| `limit` | integer | No | 1000 | Maximum data points |

#### Response Schema

```json
{
  "success": boolean,
  "data": {
    "symbol": string,
    "interval": string,
    "totalVolume24h": number,
    "volumes": [
      {
        "timestamp": integer,
        "volume": number,
        "volumeUSD": number
      }
    ]
  },
  "timestamp": integer
}
```

## Error Handling

### Standard Error Format

```json
{
  "success": false,
  "error": {
    "code": string,
    "message": string,
    "details": object
  },
  "timestamp": integer
}
```

### Common Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `INVALID_SYMBOL` | 400 | Symbol not found or invalid |
| `INVALID_INTERVAL` | 400 | Unsupported time interval |
| `INVALID_TIMEFRAME` | 400 | Invalid from/to timestamp range |
| `LIMIT_EXCEEDED` | 400 | Requested data points exceed limit |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

### Example Error Response

```json
{
  "success": false,
  "error": {
    "code": "INVALID_SYMBOL",
    "message": "Symbol 'INVALID' is not supported",
    "details": {
      "supportedSymbols": ["BTC", "ETH", "ADA", "DOT"]
    }
  },
  "timestamp": 1695686400
}
```

## Implementation Notes

- **Timestamps**: All timestamps are Unix seconds (not milliseconds)
- **Precision**: Price values support up to 8 decimal places
- **Caching**: Implement appropriate caching for historical data
- **Compression**: Use gzip compression for large responses
- **CORS**: CORS is enabled for web applications
- **5-Second Polling**: Latest price endpoint uses aggressive caching for high frequency requests

## Frontend Integration

### Recommended Libraries

- **Charts**: Chart.js, ApexCharts, or TradingView Charting Library
- **Real-time Updates**: WebSocket connection or polling every 5 seconds
- **Data Management**: React Query or SWR for caching and synchronization

### Performance Considerations

1. **Caching**: Cache historical data locally to reduce API calls
2. **Pagination**: Use limit parameter for large datasets
3. **Conditional Requests**: Use If-Modified-Since headers when available
4. **Error Handling**: Implement retry logic with exponential backoff
5. **Rate Limiting**: Respect rate limits to avoid 429 errors