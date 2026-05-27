import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import DOMPurify from 'dompurify'
import { useCurrency } from '../context/CurrencyContext'
import { formatPrice, formatLargeNumber, formatChange } from '../utils/formatters'

/**
 * CoinDetails Page Component
 * This page is rendered when a user navigates to `/coin/:id` (e.g., `/coin/bitcoin`).
 * It fetches and displays detailed information for a specific cryptocurrency.
 */
export default function CoinDetails() {
  // useParams Hook (from react-router-dom)
  // Extracts the dynamic parameters from the current URL.
  // Since our route is defined as path="/coin/:id", `id` will hold the value from the URL.
  const { id } = useParams()
  
  // Custom context hook to get the currently selected global currency and its symbol.
  const { currency, symbol } = useCurrency()
  
  // Local state for this specific page's data
  const [coin, setCoin] = useState(null)       // Holds the detailed coin data object
  const [loading, setLoading] = useState(true) // Loading state indicator
  const [error, setError] = useState(null)     // Error state indicator

  /**
   * useEffect to fetch data when the component mounts OR when `id` or `currency` changes.
   * If the user clicks a different coin, the URL `id` changes, triggering this effect again.
   */
  useEffect(() => {
    const fetchCoin = async () => {
      try {
        setLoading(true)
        setError(null) // Reset errors before fetching
        
        // Fetch detailed data for the specific coin using its ID
        const response = await axios.get(
          `https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=true`
        )
        setCoin(response.data) // Store the large data object in state
      } catch (err) {
        console.error('Error fetching coin details:', err)
        setError('Failed to fetch coin details. You might be rate-limited.')
      } finally {
        setLoading(false) // Always stop loading regardless of success or failure
      }
    }

    fetchCoin()
  }, [id, currency]) // Re-fetch or re-render if currency changes? 
  // Actually, CoinGecko returns all currencies in market_data, so we don't strictly need to re-fetch when currency changes.
  // But putting it in the dependency array is safe. Actually, better NOT to re-fetch if not needed.
  // We can just use `coin.market_data.current_price[currency]` directly.

  /**
   * Conditional Rendering (Early Returns)
   * If the data is still loading, we return a loading spinner UI.
   * The rest of the component below this IF statement will not render yet.
   */
  if (loading) {
    return (
      <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-brand-500/20 border-t-brand-500 animate-spin" />
          <div className="text-slate-400 font-medium animate-pulse">Loading coin data...</div>
        </div>
      </div>
    )
  }

  /**
   * Conditional Rendering for Errors
   * If there was an error OR the coin data is unexpectedly missing, show an error message.
   */
  if (error || !coin) {
    return (
      <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto min-h-screen">
        <div className="glass p-8 text-center rounded-2xl border border-accent-red/20">
          <div className="text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-white mb-2">Error</h2>
          <p className="text-slate-400 mb-6">{error || 'Coin not found'}</p>
          {/* Link component provides client-side navigation back to the home page */}
          <Link to="/" className="btn-primary">Back to Dashboard</Link>
        </div>
      </div>
    )
  }

  /**
   * Data Extraction and Sanitization
   * The API returns HTML strings for the coin description. Rendering raw HTML can lead to 
   * Cross-Site Scripting (XSS) attacks. We use DOMPurify to clean the HTML string before rendering it.
   */
  // Safely parse description
  const cleanDescription = DOMPurify.sanitize(coin.description?.en || 'No description available.')
  
  // Extract values dynamically based on the globally selected `currency` string (e.g. 'usd' or 'inr')
  const currentPrice = coin.market_data?.current_price[currency]
  const marketCap = coin.market_data?.market_cap[currency]
  const ath = coin.market_data?.ath[currency]
  const atl = coin.market_data?.atl[currency]
  const priceChange24h = coin.market_data?.price_change_percentage_24h_in_currency?.[currency] || coin.market_data?.price_change_percentage_24h
  
  // Determine if the price went up or down to style it green or red
  const isUp = priceChange24h >= 0

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto min-h-screen animate-in fade-in duration-500">
      
      {/* Back Link */}
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-brand-400 transition-colors mb-8 group">
        <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Dashboard
      </Link>

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-dark-800 rounded-full flex items-center justify-center p-1 border border-white/10 shadow-xl glow-purple relative overflow-hidden">
            <img src={coin.image?.large} alt={coin.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{coin.name}</h1>
              <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-bold text-slate-300 uppercase tracking-wider">
                {coin.symbol}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-brand-500/10 border border-brand-500/20 text-xs font-bold text-brand-400">
                Rank #{coin.market_cap_rank}
              </span>
            </div>
            <div className="text-slate-400 font-medium">
              Real-time {coin.name} data
            </div>
          </div>
        </div>

        <div className="md:text-right">
          <div className="text-sm text-slate-500 mb-1">Current Price</div>
          <div className="flex items-center md:justify-end gap-3">
            <span className="text-3xl sm:text-4xl font-black text-white tracking-tight tabular-nums">
              {formatPrice(currentPrice, symbol)}
            </span>
            <span className={isUp ? 'badge-up text-sm px-2 py-1' : 'badge-down text-sm px-2 py-1'}>
              {isUp ? '▲' : '▼'} {Math.abs(priceChange24h).toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div className="glass p-5 rounded-2xl hover:border-brand-500/30 transition-colors">
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Market Cap</div>
          <div className="text-white font-bold text-lg tabular-nums">
            {formatLargeNumber(marketCap, symbol)}
          </div>
        </div>
        
        <div className="glass p-5 rounded-2xl hover:border-brand-500/30 transition-colors">
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">24h Volume</div>
          <div className="text-white font-bold text-lg tabular-nums">
            {formatLargeNumber(coin.market_data?.total_volume[currency], symbol)}
          </div>
        </div>

        <div className="glass p-5 rounded-2xl hover:border-accent-green/30 transition-colors">
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>All-Time High</span>
            <span className="text-accent-green text-[10px]">Highest</span>
          </div>
          <div className="text-white font-bold text-lg tabular-nums mb-1">
            {formatPrice(ath, symbol)}
          </div>
          <div className="text-slate-500 text-xs">
            {new Date(coin.market_data?.ath_date[currency]).toLocaleDateString()}
          </div>
        </div>

        <div className="glass p-5 rounded-2xl hover:border-accent-red/30 transition-colors">
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>All-Time Low</span>
            <span className="text-accent-red text-[10px]">Lowest</span>
          </div>
          <div className="text-white font-bold text-lg tabular-nums mb-1">
            {formatPrice(atl, symbol)}
          </div>
          <div className="text-slate-500 text-xs">
            {new Date(coin.market_data?.atl_date[currency]).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Description Section */}
      <div className="glass p-6 sm:p-8 rounded-3xl relative overflow-hidden">
        {/* Glow effect behind description */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <svg className="w-5 h-5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          About {coin.name}
        </h2>
        
        {/* 
          dangerouslySetInnerHTML: React's way to set raw HTML (like innerHTML in vanilla JS).
          It is called "dangerously" to remind developers of XSS risks.
          This is why we used DOMPurify to sanitize the HTML string above.
        */}
        <div 
          className="prose prose-invert prose-slate max-w-none text-slate-300 leading-relaxed text-sm sm:text-base prose-a:text-brand-400 hover:prose-a:text-brand-300 prose-a:transition-colors"
          dangerouslySetInnerHTML={{ __html: cleanDescription }}
        />
      </div>

    </div>
  )
}
