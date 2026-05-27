// src/components/CoinTable.jsx
// ─────────────────────────────────────────────────────────────
// Full crypto coins table with:
//   - Sort by any column
//   - Search/filter by name or symbol
//   - Shimmer loading skeletons
//   - Responsive columns (some hidden on small screens)
//   - Sparkline charts
// ─────────────────────────────────────────────────────────────
import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { formatPrice, formatLargeNumber, formatSupply, formatChange } from '../utils/formatters'
import SparklineChart from './SparklineChart'
import TableSkeleton from './TableSkeleton'
import { useCurrency } from '../context/CurrencyContext'

// ── Sort icon component ──────────────────────────────────────
/**
 * A small helper component to render the sorting arrows in the table headers.
 */
function SortIcon({ active, direction }) {
  return (
    <span className={`ml-1 text-xs transition-colors ${active ? 'text-brand-400' : 'text-slate-600'}`}>
      {active && direction === 'asc' ? '↑' : active && direction === 'desc' ? '↓' : '↕'}
    </span>
  )
}

// ── Column header button ────────────────────────────────────
/**
 * A clickable table header cell (`<th>`) that triggers a sort when clicked.
 * We pass `onSort` from the parent component down to this child.
 */
function SortHeader({ children, field, sortConfig, onSort, className = '' }) {
  const active = sortConfig.field === field
  return (
    <th
      className={`px-4 py-3 text-xs font-semibold text-slate-500 cursor-pointer select-none hover:text-slate-300 transition-colors whitespace-nowrap ${className}`}
      onClick={() => onSort(field)} // Call the parent's sort function with this column's field name
    >
      {children}
      <SortIcon active={active} direction={sortConfig.direction} />
    </th>
  )
}

// ── Single coin row ─────────────────────────────────────────
/**
 * CoinRow Component
 * Represents a single row (`<tr>`) in our table.
 * It receives a specific `coin` object and the global `symbol` string as props.
 */
function CoinRow({ coin, index, symbol }) {
  const isUp = coin.change24h >= 0
  
  // useNavigate hook from React Router allows programmatic navigation.
  // Instead of using a <Link>, we use this hook to navigate when the entire row is clicked.
  const navigate = useNavigate()

  return (
    <tr 
      className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors group cursor-pointer"
      onClick={() => navigate(`/coin/${coin.id}`)} // Navigate to the coin details page on click
    >
      {/* Rank */}
      <td className="px-4 py-4 text-slate-500 text-sm font-medium w-12">
        {coin.rank}
      </td>

      {/* Coin name + symbol */}
      <td className="px-4 py-4">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="relative flex-shrink-0">
            <img
              src={coin.logo}
              alt={coin.name}
              className="w-9 h-9 rounded-full"
              onError={(e) => {
                // Fallback to initial letter if image fails to load
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
            {/* Fallback avatar */}
            <div
              className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400/30 to-accent-green/20 border border-white/10 items-center justify-center text-sm font-bold text-white hidden"
            >
              {coin.symbol[0]}
            </div>
          </div>

          {/* Name & symbol */}
          <div>
            <div className="font-semibold text-white text-sm group-hover:text-brand-400 transition-colors">
              {coin.name}
            </div>
            <div className="text-xs text-slate-500 font-medium">{coin.symbol}</div>
          </div>
        </div>
      </td>

      {/* Price */}
      <td className="px-4 py-4 text-right">
        <span className="font-semibold text-white text-sm tabular-nums">
          {formatPrice(coin.price, symbol)}
        </span>
      </td>

      {/* 24h change */}
      <td className="px-4 py-4 text-right">
        <span className={isUp ? 'badge-up' : 'badge-down'}>
          {isUp ? '▲' : '▼'} {Math.abs(coin.change24h).toFixed(2)}%
        </span>
      </td>

      {/* Market cap - hidden on small screens */}
      <td className="px-4 py-4 text-right hidden md:table-cell">
        <span className="text-slate-300 text-sm tabular-nums">
          {formatLargeNumber(coin.marketCap, symbol)}
        </span>
      </td>

      {/* 24h Volume - hidden on smaller screens */}
      <td className="px-4 py-4 text-right hidden lg:table-cell">
        <span className="text-slate-300 text-sm tabular-nums">
          {formatLargeNumber(coin.volume24h, symbol)}
        </span>
      </td>

      {/* Circulating supply - hidden on even larger screens */}
      <td className="px-4 py-4 text-right hidden xl:table-cell">
        <span className="text-slate-500 text-xs tabular-nums">
          {formatSupply(coin.circulatingSupply, coin.symbol)}
        </span>
      </td>

      {/* Sparkline */}
      <td className="px-4 py-4 hidden xl:table-cell">
        <div className="flex justify-end">
          <SparklineChart data={coin.sparkline} isUp={isUp} />
        </div>
      </td>
    </tr>
  )
}

// ── Main CoinTable component ─────────────────────────────────
/**
 * CoinTable Component
 * The main table component. It handles local state for searching and sorting,
 * and renders a list of CoinRow components based on that state.
 */
export default function CoinTable({ coinsData = [], loading = true, error = null }) {
  const { symbol } = useCurrency()
  
  // Local state for the search input
  const [search, setSearch] = useState('')
  
  // Local state for table sorting configuration (which column, and asc/desc)
  const [sortConfig, setSortConfig] = useState({ field: 'rank', direction: 'asc' })

  // Function to toggle the sorting order when a column header is clicked
  function handleSort(field) {
    setSortConfig((prev) => ({
      field,
      // If clicking the same column, toggle direction. Otherwise, default to 'asc'.
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc',
    }))
  }

  /**
   * useMemo Hook
   * useMemo is used for performance optimization. It "memoizes" (caches) the result of a calculation.
   * Sorting and filtering an array of 100+ items on every keystroke can be slow.
   * By wrapping it in useMemo, React only recalculates the `filteredCoins` array
   * when one of its dependencies (`coinsData`, `search`, or `sortConfig`) changes.
   * If the component re-renders for some other reason, it just uses the cached array.
   */
  const filteredCoins = useMemo(() => {
    // Create a copy of the original data array to avoid mutating it directly
    let coins = [...coinsData]

    // 1. Filter by search term
    if (search.trim()) {
      const q = search.toLowerCase()
      // .filter() creates a new array with all elements that pass the test
      coins = coins.filter(
        (c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
      )
    }

    // 2. Sort the filtered array
    coins.sort((a, b) => {
      const aVal = a[sortConfig.field]
      const bVal = b[sortConfig.field]
      const mult = sortConfig.direction === 'asc' ? 1 : -1
      
      // String comparison vs Number comparison
      if (typeof aVal === 'string') return aVal.localeCompare(bVal) * mult
      return (aVal - bVal) * mult
    })

    return coins
  }, [coinsData, search, sortConfig]) // Dependencies array

  return (
    <section id="markets" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

      {/* ── Section header ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Live <span className="gradient-text">Market</span> Prices
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            {coinsData.length} coins tracked · refreshes every 60s
          </p>
        </div>

        {/* Search input - A controlled component (value is bound to state `search`) */}
        <div className="relative w-full sm:w-64">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            id="coin-search"
            type="text"
            value={search} // Controlled input value
            onChange={(e) => setSearch(e.target.value)} // Update state on every keystroke
            placeholder="Search coins…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-dark-700/60 border border-white/5
                       focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30
                       text-white placeholder-slate-500 text-sm outline-none transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')} // Clear search input
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* ── Table card ── */}
      <div className="glass overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06] bg-dark-700/40">
                <SortHeader field="rank" sortConfig={sortConfig} onSort={handleSort} className="text-left w-12">
                  #
                </SortHeader>
                <SortHeader field="name" sortConfig={sortConfig} onSort={handleSort} className="text-left">
                  Coin
                </SortHeader>
                <SortHeader field="price" sortConfig={sortConfig} onSort={handleSort} className="text-right">
                  Price
                </SortHeader>
                <SortHeader field="change24h" sortConfig={sortConfig} onSort={handleSort} className="text-right">
                  24h %
                </SortHeader>
                <SortHeader field="marketCap" sortConfig={sortConfig} onSort={handleSort} className="text-right hidden md:table-cell">
                  Market Cap
                </SortHeader>
                <SortHeader field="volume24h" sortConfig={sortConfig} onSort={handleSort} className="text-right hidden lg:table-cell">
                  Volume (24h)
                </SortHeader>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 hidden xl:table-cell">
                  Supply
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 hidden xl:table-cell">
                  7d Chart
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Conditional Rendering Chain */}
              {loading ? (
                // 1. If loading is true, show skeleton rows
                <TableSkeleton rows={8} />
              ) : error ? (
                // 2. Else if there is an error, show the error message
                <tr>
                  <td colSpan={8} className="py-20 text-center text-accent-red">
                    <div className="text-4xl mb-3">⚠️</div>
                    <p>{error}</p>
                  </td>
                </tr>
              ) : filteredCoins.length === 0 ? (
                // 3. Else if the search yielded no results, show a "not found" message
                <tr>
                  <td colSpan={8} className="py-20 text-center text-slate-500">
                    <div className="text-4xl mb-3">🔍</div>
                    <p>No coins found for "<span className="text-slate-300">{search}</span>"</p>
                  </td>
                </tr>
              ) : (
                // 4. Finally, if we have data, use .map() to loop through the array and render a CoinRow for each item
                // The `key` prop is required by React when mapping over lists to help it identify which items have changed, been added, or been removed.
                filteredCoins.map((coin, i) => (
                  <CoinRow key={coin.id} coin={coin} index={i} symbol={symbol} />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table footer */}
        {!loading && !error && filteredCoins.length > 0 && (
          <div className="px-4 py-3 border-t border-white/[0.04] flex items-center justify-between text-xs text-slate-600">
            <span>Showing {filteredCoins.length} of {coinsData.length} coins</span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
              Live data
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
