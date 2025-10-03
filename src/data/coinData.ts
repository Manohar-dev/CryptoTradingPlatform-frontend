export interface CoinData {
  id: string
  rank: number
  name: string
  symbol: string
  price: number
  priceChange24h: number
  circulatingSupply: number
  volume24h: number
  marketCap: number
  icon: string
  color: string
}

export const coinData: CoinData[] = [
  {
    id: 'bitcoin',
    rank: 1,
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 118041.91,
    priceChange24h: 2.45,
    circulatingSupply: 19.87,
    volume24h: 168000000,
    marketCap: 2345187317345.37,
    icon: '₿',
    color: '#f7931a'
  },
  {
    id: 'catcoin',
    rank: 2,
    name: 'CatCoin',
    symbol: 'CAT',
    price: 0.00,
    priceChange24h: -1.23,
    circulatingSupply: 50.00,
    volume24h: 266810000,
    marketCap: 476676856948.92,
    icon: 'C',
    color: '#ff6b6b'
  },
  {
    id: 'ethereum',
    rank: 3,
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3683.89,
    priceChange24h: 1.87,
    circulatingSupply: 120.73,
    volume24h: 233800000,
    marketCap: 444745755451.29,
    icon: 'Ξ',
    color: '#627eea'
  },
  {
    id: 'xrp',
    rank: 4,
    name: 'XRP',
    symbol: 'XRP',
    price: 3.45,
    priceChange24h: -0.98,
    circulatingSupply: 58.62,
    volume24h: 510990000,
    marketCap: 202329426922.12,
    icon: 'X',
    color: '#23292f'
  },
  {
    id: 'bnb',
    rank: 5,
    name: 'BNB',
    symbol: 'BNB',
    price: 705.30,
    priceChange24h: 3.21,
    circulatingSupply: 140.69,
    volume24h: 64310000,
    marketCap: 105003892560.44,
    icon: 'B',
    color: '#f3ba2f'
  },
  {
    id: 'solana',
    rank: 6,
    name: 'Solana',
    symbol: 'SOL',
    price: 178.63,
    priceChange24h: 4.52,
    circulatingSupply: 520.86,
    volume24h: 23580000,
    marketCap: 92898073446.90,
    icon: 'S',
    color: '#00d4aa'
  },
  {
    id: 'moodeng',
    rank: 7,
    name: 'MOODENG',
    symbol: 'MOODENG',
    price: 0.19,
    priceChange24h: -2.15,
    circulatingSupply: 400.51,
    volume24h: 96980000,
    marketCap: 77669749272.18,
    icon: 'M',
    color: '#9945ff'
  },
  {
    id: 'usdc',
    rank: 8,
    name: 'USDC',
    symbol: 'USDC',
    price: 1.00,
    priceChange24h: 0.02,
    circulatingSupply: 60.75,
    volume24h: 960810000,
    marketCap: 60666212605.10,
    icon: '$',
    color: '#2775ca'
  },
  {
    id: 'tron',
    rank: 9,
    name: 'TRON',
    symbol: 'TRX',
    price: 0.32,
    priceChange24h: 1.25,
    circulatingSupply: 94.89,
    volume24h: 913100000,
    marketCap: 30289978050.24,
    icon: 'T',
    color: '#eb0029'
  },
  {
    id: 'cardano',
    rank: 10,
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.85,
    priceChange24h: -0.75,
    circulatingSupply: 35.32,
    volume24h: 331200000,
    marketCap: 29942601135.97,
    icon: 'A',
    color: '#0033ad'
  },
  {
    id: 'hyperliquid',
    rank: 11,
    name: 'Hyperliquid',
    symbol: 'HYPE',
    price: 45.14,
    priceChange24h: 8.95,
    circulatingSupply: 333.93,
    volume24h: 1120000,
    marketCap: 15072894322.91,
    icon: 'H',
    color: '#4a90e2'
  },
  {
    id: 'stellar',
    rank: 12,
    name: 'Stellar',
    symbol: 'XLM',
    price: 0.46,
    priceChange24h: 2.18,
    circulatingSupply: 31.06,
    volume24h: 271200000,
    marketCap: 14011238638.46,
    icon: 'S',
    color: '#000000'
  }
]

export const formatNumber = (num: number): string => {
  if (num >= 1e12) {
    return `$${(num / 1e12).toFixed(2)}T`
  }
  if (num >= 1e9) {
    return `$${(num / 1e9).toFixed(2)}B`
  }
  if (num >= 1e6) {
    return `$${(num / 1e6).toFixed(2)}M`
  }
  if (num >= 1e3) {
    return `$${(num / 1e3).toFixed(2)}K`
  }
  return `$${num.toFixed(2)}`
}

export const formatVolume = (num: number): string => {
  if (num >= 1e9) {
    return `${(num / 1e9).toFixed(2)}B`
  }
  if (num >= 1e6) {
    return `${(num / 1e6).toFixed(0)}M`
  }
  if (num >= 1e3) {
    return `${(num / 1e3).toFixed(0)}K`
  }
  return num.toString()
}

export const formatSupply = (num: number): string => {
  if (num >= 1e6) {
    return `${(num / 1e6).toFixed(2)}M`
  }
  if (num >= 1e3) {
    return `${(num / 1e3).toFixed(2)}K`
  }
  return `${num.toFixed(2)}`
}