// src/components/StatsBar.jsx
// ─────────────────────────────────────────────────────────────
// Horizontal scrolling bar showing global market statistics.
// ─────────────────────────────────────────────────────────────
import { MARKET_STATS } from '../data/cryptoData'
import { formatChange } from '../utils/formatters'
import { useCurrency } from '../context/CurrencyContext'

/**
 * StatCard Component (Reusable UI Component)
 * This component takes props to render a consistent card for any statistic.
 * Reusability is a core concept in React; instead of writing the same HTML 5 times,
 * we write it once and pass different data to it.
 */
function StatCard({ icon, label, value, change }) {
  // If `change` is undefined (some stats don't have a 24h change), we default to positive coloring
  const isPositive = change === undefined || change >= 0
  
  return (
    <div className="glass flex items-center gap-4 px-5 py-4 min-w-[200px] flex-shrink-0">
      {/* Icon bubble */}
      <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center text-xl flex-shrink-0">
        {icon}
      </div>
      <div>
        <div className="text-xs text-slate-500 mb-0.5">{label}</div>
        <div className="font-bold text-white text-base">{value}</div>
        
        {/* 
          Conditional Rendering: 
          Only render the change percentage if the `change` prop was provided. 
          `change !== undefined && (...)` is a common React pattern for this.
        */}
        {change !== undefined && (
          <div className={`text-xs font-medium ${isPositive ? 'text-accent-green' : 'text-accent-red'}`}>
            {formatChange(change)} today
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * StatsBar Component
 * Renders a row of `StatCard` components.
 */
export default function StatsBar() {
  // Access global currency symbol from Context
  const { symbol } = useCurrency()

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* 
        Horizontal Scrolling Container:
        - `flex`: lays children out in a row
        - `overflow-x-auto`: enables horizontal scrolling if the content is wider than the screen
        - `scrollbar-hide`: custom utility class to hide the scrollbar for a cleaner look
      */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {/* Pass static data to our reusable StatCard component */}
        <StatCard
          icon="🌐"
          label="Global Market Cap"
          value={`${symbol}${MARKET_STATS.totalMarketCap}T`}
          change={MARKET_STATS.marketCapChange}
        />
        <StatCard
          icon="📊"
          label="24h Volume"
          value={`${symbol}${MARKET_STATS.totalVolume24h}B`}
        />
        <StatCard
          icon="₿"
          label="BTC Dominance"
          value={`${MARKET_STATS.btcDominance}%`}
        />
        <StatCard
          icon="🪙"
          label="Active Cryptos"
          value={MARKET_STATS.activeCryptos.toLocaleString()}
        />
        <StatCard
          icon="😨"
          label="Fear & Greed"
          value={`${MARKET_STATS.fearGreedIndex} — ${MARKET_STATS.fearGreedLabel}`}
          change={MARKET_STATS.fearGreedIndex > 50 ? 1 : -1}
        />
      </div>
    </section>
  )
}
