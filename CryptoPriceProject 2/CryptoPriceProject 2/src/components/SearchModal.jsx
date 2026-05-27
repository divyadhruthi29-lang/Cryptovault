// src/components/SearchModal.jsx
// ─────────────────────────────────────────────────────────────
// Command+K style search modal for instant filtering of coins.
// ─────────────────────────────────────────────────────────────
import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCurrency } from '../context/CurrencyContext'

/**
 * SearchModal Component
 * A popup overlay that allows users to search for specific coins.
 * It uses `useRef` to auto-focus the input field as soon as it opens.
 */
export default function SearchModal({ isOpen, onClose, coinsData }) {
  const { symbol } = useCurrency()
  
  // Controlled input state for the search query
  const [query, setQuery] = useState('')
  
  // useRef Hook
  // Creates a mutable reference object that persists for the lifetime of the component.
  // We use this to get direct access to the underlying HTML <input> element so we can call `.focus()` on it.
  const inputRef = useRef(null)

  /**
   * useEffect Hook for DOM manipulation
   * This effect runs whenever `isOpen` changes.
   */
  useEffect(() => {
    if (isOpen) {
      // When the modal opens, wait 100ms (for the animation/render) then focus the input
      setTimeout(() => inputRef.current?.focus(), 100)
      
      // Prevent the background page from scrolling while the modal is open
      document.body.style.overflow = 'hidden'
    } else {
      // Restore scrolling and clear the search query when the modal closes
      document.body.style.overflow = 'auto'
      setQuery('')
    }
    
    // Cleanup function: runs when the component unmounts or before the effect runs again.
    // Ensures the body scroll is always restored to prevent the page from getting "stuck".
    return () => { document.body.style.overflow = 'auto' }
  }, [isOpen])

  /**
   * Instant filtering logic
   * We filter the `coinsData` array based on the `query` state.
   * This calculation runs on every render, but since it's just top 6 results, it's very fast.
   */
  const filteredCoins = coinsData.filter((c) => {
    const q = query.toLowerCase()
    return c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
  }).slice(0, 6) // Show only the top 6 matches to keep the modal compact

  // Conditional Rendering (Early Return)
  // If `isOpen` is false, render nothing (null). The component technically exists in the tree but has no UI.
  if (!isOpen) return null

  return (
    // React Portal could be used here for modals, but fixed positioning works well for simple cases.
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 sm:px-6">
      {/* 
        Backdrop 
        Clicking this dark, blurred background closes the modal.
      */}
      <div 
        className="absolute inset-0 bg-dark-900/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal content */}
      <div className="relative w-full max-w-xl bg-dark-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden mt-10">
        
        {/* Search Input Area */}
        <div className="flex items-center px-4 py-4 border-b border-white/5">
          <svg className="w-5 h-5 text-brand-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          
          {/* Controlled Input: value is driven by React state (`query`) */}
          <input
            ref={inputRef} // Attach the ref object to this DOM node
            type="text"
            className="flex-1 bg-transparent border-none text-white placeholder-slate-500 focus:outline-none text-lg"
            placeholder="Search by coin name or symbol..."
            value={query}
            onChange={(e) => setQuery(e.target.value)} // Update state on every keystroke
          />
          
          <button 
            onClick={onClose}
            className="px-2 py-1 bg-white/5 hover:bg-white/10 text-slate-400 rounded-md text-xs font-mono transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {query.trim() === '' ? (
            // State 1: User hasn't typed anything yet
            <div className="px-4 py-8 text-center text-slate-500 text-sm">
              Type to search cryptocurrencies...
            </div>
          ) : filteredCoins.length > 0 ? (
            // State 2: User typed something and we found matches
            <div className="space-y-1">
              {filteredCoins.map((coin) => (
                // Use React Router's <Link> to navigate to the coin details page.
                // We also call `onClose` so the modal disappears after they click a result.
                <Link
                  key={coin.id}
                  to={`/coin/${coin.id}`}
                  onClick={onClose}
                  className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <img src={coin.logo} alt={coin.name} className="w-8 h-8 rounded-full" />
                    <div>
                      <div className="text-white font-medium group-hover:text-brand-400 transition-colors">
                        {coin.name}
                      </div>
                      <div className="text-slate-500 text-xs">{coin.symbol}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-medium text-sm tabular-nums">
                      {symbol}{coin.price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
                    </div>
                    <div className={`text-xs ${coin.change24h >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
                      {coin.change24h >= 0 ? '▲' : '▼'} {Math.abs(coin.change24h).toFixed(2)}%
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            // State 3: User typed something but no matches were found
            <div className="px-4 py-8 text-center text-slate-500 text-sm">
              No results found for "{query}"
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
