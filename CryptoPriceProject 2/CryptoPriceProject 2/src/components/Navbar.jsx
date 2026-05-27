// src/components/Navbar.jsx
// ─────────────────────────────────────────────────────────────
// Top navigation bar: logo, nav links, CTA button, mobile menu.
// ─────────────────────────────────────────────────────────────
import { useState } from 'react'
import { useCurrency } from '../context/CurrencyContext'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = []

/**
 * Navbar Component
 * Props:
 * - onSearchClick: Function passed from App.jsx to open the search modal.
 * - onAuthClick: Function passed from App.jsx to open the login modal.
 */
export default function Navbar({ onSearchClick, onAuthClick }) {
  // Local state to track if the mobile hamburger menu is open or closed
  const [mobileOpen, setMobileOpen] = useState(false)
  
  // Access global states using our custom context hooks
  const { currency, setCurrency } = useCurrency()
  const { user, logout } = useAuth()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-dark-900/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <a href="/" className="flex items-center gap-2.5 group">
            {/* SVG icon */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-accent-green flex items-center justify-center shadow-lg group-hover:shadow-brand-400/50 transition-shadow">
              <svg viewBox="0 0 24 24" fill="none" className="w-4.5 h-4.5" width="18" height="18">
                <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" fill="white" fillOpacity="0.9" />
                <path d="M12 2v20M3 7l9 5 9-5" stroke="white" strokeWidth="1.2" strokeOpacity="0.4" />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight">
              Crypto<span className="gradient-text">Vault</span>
            </span>
          </a>

          {/* ── Desktop nav links ── */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-150"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* ── Right side: search + currency + CTA ── */}
          <div className="hidden md:flex items-center gap-3">
            {/* Currency Dropdown 
                Changing this select calls setCurrency from Context, 
                updating it globally across the app. */}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-white/5 border border-white/5 hover:border-brand-500/40 text-slate-300 text-sm rounded-lg px-2 py-1.5 focus:outline-none transition-all duration-200 cursor-pointer"
            >
              <option value="usd" className="bg-dark-800 text-white">USD ($)</option>
              <option value="inr" className="bg-dark-800 text-white">INR (₹)</option>
              <option value="eur" className="bg-dark-800 text-white">EUR (€)</option>
            </select>
            
            {/* Search pill - triggers the prop function passed from parent */}
            <button 
              onClick={onSearchClick}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 hover:border-brand-500/40 text-slate-500 hover:text-slate-300 text-sm transition-all duration-200 group"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="text-xs">Search coins…</span>
              <kbd className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded bg-white/10 font-mono group-hover:bg-brand-500/20 transition-colors">⌘K</kbd>
            </button>

            {/* Conditional Rendering based on Auth State */}
            {!user ? (
              // If `user` is null (not logged in), show the "Sign In" button
              <button onClick={onAuthClick} className="btn-primary text-sm py-2">
                Sign In
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            ) : (
              // If `user` exists, show the user avatar and "Logout" button
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-sm border border-brand-500/30">
                    {/* Display the first letter of the user's name */}
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-slate-300 hidden lg:block">{user.name}</span>
                </div>
                <button onClick={logout} className="text-xs text-slate-400 hover:text-white transition-colors">
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            // Toggles the mobile menu open/closed
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {/* Conditional render for hamburger vs 'X' icon */}
            {mobileOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ── */}
      {/* Logical AND (&&): React will only render the div if `mobileOpen` is true */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-dark-800/95 backdrop-blur-xl px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-4 py-2.5 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              onClick={() => setMobileOpen(false)} // Close menu on click
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-white/5 mt-2 space-y-3">
            <select
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value)
                setMobileOpen(false) // Close menu after changing currency
              }}
              className="w-full bg-white/5 border border-white/5 text-slate-300 text-sm rounded-lg px-3 py-2.5 focus:outline-none"
            >
              <option value="usd" className="bg-dark-800 text-white">USD ($)</option>
              <option value="inr" className="bg-dark-800 text-white">INR (₹)</option>
              <option value="eur" className="bg-dark-800 text-white">EUR (€)</option>
            </select>
            {!user ? (
              <button 
                onClick={() => { onAuthClick(); setMobileOpen(false); }} 
                className="btn-primary w-full justify-center"
              >
                Sign In
              </button>
            ) : (
              <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-8 h-8 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-sm border border-brand-500/30">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-slate-300">{user.name}</span>
                </div>
                <button 
                  onClick={() => { logout(); setMobileOpen(false); }} 
                  className="w-full text-left px-2 py-2 text-sm text-red-400 hover:text-red-300 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
