// src/data/cryptoData.js
// ─────────────────────────────────────────────────────────────
// Static mock data so the app works without a real API key.
// Each coin has the same shape a real CoinGecko response would.
// ─────────────────────────────────────────────────────────────

/**
 * MOCK DATA
 * When building a frontend application, you often have to wait for the backend team
 * to finish the API, or you might hit rate limits on free public APIs.
 * Storing a static array of mock data allows you to build out the UI and components
 * without worrying about network errors.
 * 
 * Notice that we structure this data EXACTLY how the real API would return it.
 * This makes swapping from mock data to real data later much easier.
 */
export const COINS = [
  {
    id: 'bitcoin',
    rank: 1,
    name: 'Bitcoin',
    symbol: 'BTC',
    logo: 'https://assets.coingecko.com/coins/images/1/thumb/bitcoin.png',
    price: 67284.52,
    change24h: 2.41,
    marketCap: 1323000000000,
    volume24h: 38200000000,
    circulatingSupply: 19700000,
    sparkline: [65000, 65800, 66200, 65500, 67000, 66800, 67284],
  },
  {
    id: 'ethereum',
    rank: 2,
    name: 'Ethereum',
    symbol: 'ETH',
    logo: 'https://assets.coingecko.com/coins/images/279/thumb/ethereum.png',
    price: 3512.18,
    change24h: 1.87,
    marketCap: 421000000000,
    volume24h: 18500000000,
    circulatingSupply: 120200000,
    sparkline: [3400, 3420, 3480, 3460, 3510, 3490, 3512],
  },
  {
    id: 'binancecoin',
    rank: 3,
    name: 'BNB',
    symbol: 'BNB',
    logo: 'https://assets.coingecko.com/coins/images/825/thumb/bnb-icon2_2x.png',
    price: 594.33,
    change24h: -0.63,
    marketCap: 86400000000,
    volume24h: 2100000000,
    circulatingSupply: 145300000,
    sparkline: [600, 598, 595, 592, 596, 594, 594],
  },
  {
    id: 'solana',
    rank: 4,
    name: 'Solana',
    symbol: 'SOL',
    logo: 'https://assets.coingecko.com/coins/images/4128/thumb/solana.png',
    price: 178.94,
    change24h: 4.12,
    marketCap: 82100000000,
    volume24h: 4700000000,
    circulatingSupply: 459000000,
    sparkline: [168, 170, 173, 175, 177, 179, 179],
  },
  {
    id: 'ripple',
    rank: 5,
    name: 'XRP',
    symbol: 'XRP',
    logo: 'https://assets.coingecko.com/coins/images/44/thumb/xrp-symbol-white-128.png',
    price: 0.5842,
    change24h: -1.24,
    marketCap: 31900000000,
    volume24h: 1300000000,
    circulatingSupply: 54600000000,
    sparkline: [0.59, 0.588, 0.585, 0.582, 0.587, 0.584, 0.584],
  },
  {
    id: 'cardano',
    rank: 6,
    name: 'Cardano',
    symbol: 'ADA',
    logo: 'https://assets.coingecko.com/coins/images/975/thumb/cardano.png',
    price: 0.4621,
    change24h: 0.97,
    marketCap: 16300000000,
    volume24h: 420000000,
    circulatingSupply: 35300000000,
    sparkline: [0.455, 0.458, 0.461, 0.459, 0.463, 0.462, 0.462],
  },
  {
    id: 'dogecoin',
    rank: 7,
    name: 'Dogecoin',
    symbol: 'DOGE',
    logo: 'https://assets.coingecko.com/coins/images/5/thumb/dogecoin.png',
    price: 0.1628,
    change24h: 3.45,
    marketCap: 23500000000,
    volume24h: 1800000000,
    circulatingSupply: 144300000000,
    sparkline: [0.155, 0.157, 0.160, 0.159, 0.162, 0.163, 0.163],
  },
  {
    id: 'polkadot',
    rank: 8,
    name: 'Polkadot',
    symbol: 'DOT',
    logo: 'https://assets.coingecko.com/coins/images/12171/thumb/polkadot.png',
    price: 7.84,
    change24h: -2.15,
    marketCap: 10200000000,
    volume24h: 380000000,
    circulatingSupply: 1300000000,
    sparkline: [8.1, 8.0, 7.95, 7.88, 7.82, 7.85, 7.84],
  },
  {
    id: 'avalanche',
    rank: 9,
    name: 'Avalanche',
    symbol: 'AVAX',
    logo: 'https://assets.coingecko.com/coins/images/12559/thumb/Avalanche_Circle_RedWhite_Trans.png',
    price: 38.24,
    change24h: 5.67,
    marketCap: 15600000000,
    volume24h: 870000000,
    circulatingSupply: 408000000,
    sparkline: [36, 36.5, 37.2, 37.8, 38.0, 38.2, 38.24],
  },
  {
    id: 'chainlink',
    rank: 10,
    name: 'Chainlink',
    symbol: 'LINK',
    logo: 'https://assets.coingecko.com/coins/images/877/thumb/chainlink-new-logo.png',
    price: 14.53,
    change24h: -0.88,
    marketCap: 8900000000,
    volume24h: 540000000,
    circulatingSupply: 612000000,
    sparkline: [14.8, 14.7, 14.6, 14.55, 14.5, 14.52, 14.53],
  },
]

// ─── Market Stats (shown in hero / stats bar) ───────────────────────────────
// We export this as a named constant so it can be imported specifically where needed.
export const MARKET_STATS = {
  totalMarketCap: 2.41,           // trillion USD
  totalVolume24h: 98.4,           // billion USD
  btcDominance: 54.8,             // percent
  activeCryptos: 12483,
  marketCapChange: 1.42,          // percent (24h)
  fearGreedIndex: 72,             // 0-100
  fearGreedLabel: 'Greed',
}
