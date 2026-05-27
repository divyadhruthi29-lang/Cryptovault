// src/components/Hero.jsx
// ─────────────────────────────────────────────────────────────
// Full-width hero section with headline, sub-copy, CTAs, and
// animated floating coin badges.
// ─────────────────────────────────────────────────────────────
import { MARKET_STATS } from '../data/cryptoData'
import { formatPrice } from '../utils/formatters'
import { useCurrency } from '../context/CurrencyContext'

/**
 * StatPill Component
 * This is a "Pure Functional Component". It just takes props and returns UI.
 * It doesn't have any state or side effects, making it very fast and easy to test.
 * We destructure `label`, `value`, and `up` directly from the props object.
 */
function StatPill({ label, value, up }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-sm">
      <span className="text-slate-400">{label}</span>
      {/* Template literal to dynamically set the CSS class based on the `up` boolean prop */}
      <span className={`font-semibold ${up ? 'text-accent-green' : 'text-white'}`}>{value}</span>
    </div>
  )
}

/**
 * FloatingCoin Component
 * Another pure component used for decorative purposes on the right side of the Hero.
 */
function FloatingCoin({ name, symbol, price, change, style, delay }) {
  const isUp = change >= 0
  return (
    <div
      className="glass px-4 py-3 flex items-center gap-3 shadow-xl"
      // Inline styles in React take an object instead of a string.
      // We spread the `style` prop to allow custom positioning, and add an animation delay.
      style={{
        ...style,
        animation: `float ${5 + delay}s ease-in-out ${delay}s infinite`,
      }}
    >
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400/20 to-accent-green/20 flex items-center justify-center border border-white/10 text-base font-bold text-white">
        {/* Render just the first letter of the symbol */}
        {symbol[0]}
      </div>
      <div>
        <div className="text-xs text-slate-400">{name}</div>
        <div className="text-sm font-bold text-white">{price}</div>
      </div>
      <span className={isUp ? 'badge-up' : 'badge-down'}>
        {isUp ? '▲' : '▼'} {Math.abs(change)}%
      </span>
    </div>
  )
}

/**
 * Hero Component
 * The main banner at the top of the Dashboard.
 * Props: `coinsData` (defaults to an empty array if not provided)
 */
export default function Hero({ coinsData = [] }) {
  const { symbol } = useCurrency()
  
  // Extract the top 4 coins for our decorative floating badges
  const top4 = coinsData.slice(0, 4)

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">

      {/* ── Background glows (Purely decorative CSS) ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent-green/8 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(124,109,250,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(124,109,250,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-32">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* ── Left: copy ── */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-400 text-xs font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-ping" />
              Live Market Data · Updated every 60s
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.08] tracking-tight mb-6">
              Track Crypto{' '}
              <span className="gradient-text">Markets</span>
              <br />
              in Real Time.
            </h1>

            <p className="text-slate-400 text-lg lg:text-xl max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              Your premium dashboard for live prices, market trends, and portfolio analytics —{' '}
              <span className="text-slate-300">all in one place.</span>
            </p>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10">
              <a href="#markets" id="hero-cta-primary" className="btn-primary px-8 py-3.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Explore Markets
              </a>
            </div>

            {/* Quick stats row */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              <StatPill label="Market Cap" value={`${symbol}${MARKET_STATS.totalMarketCap}T`} up />
              <StatPill label="BTC Dom." value={`${MARKET_STATS.btcDominance}%`} />
              <StatPill label="Fear & Greed" value={`${MARKET_STATS.fearGreedIndex} · ${MARKET_STATS.fearGreedLabel}`} up />
            </div>
          </div>

          {/* ── Right: floating coin badges (decorative) ── */}
          <div className="relative flex-shrink-0 w-full lg:w-[420px] h-[340px] lg:h-[480px] hidden sm:block">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full border border-brand-500/20 flex items-center justify-center relative">
                <div className="w-32 h-32 rounded-full border border-brand-500/30 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-400/20 to-accent-green/20 border border-brand-400/40 glow-purple flex items-center justify-center">
                    <span className="text-2xl font-black gradient-text">₿</span>
                  </div>
                </div>
                {/* Orbit dot */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-brand-400 shadow-lg" style={{ boxShadow: '0 0 12px rgba(124,109,250,0.8)' }} />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-accent-green" style={{ boxShadow: '0 0 10px rgba(0,212,170,0.8)' }} />
              </div>
            </div>

            {/* Conditional Rendering: Only show floating badges if we have data */}
            {top4.length >= 4 && (
              // React Fragment (<> ... </>) to group elements without a wrapper div
              <>
                <FloatingCoin
                  name={top4[0].name} symbol={top4[0].symbol} price={formatPrice(top4[0].price, symbol)} change={top4[0].change24h}
                  style={{ position: 'absolute', top: '5%', right: '0%' }}
                  delay={0}
                />
                <FloatingCoin
                  name={top4[1].name} symbol={top4[1].symbol} price={formatPrice(top4[1].price, symbol)} change={top4[1].change24h}
                  style={{ position: 'absolute', top: '40%', left: '-5%' }}
                  delay={1.5}
                />
                <FloatingCoin
                  name={top4[3].name} symbol={top4[3].symbol} price={formatPrice(top4[3].price, symbol)} change={top4[3].change24h}
                  style={{ position: 'absolute', bottom: '5%', right: '5%' }}
                  delay={0.8}
                />
                <FloatingCoin
                  name={top4[2].name} symbol={top4[2].symbol} price={formatPrice(top4[2].price, symbol)} change={top4[2].change24h}
                  style={{ position: 'absolute', top: '18%', left: '20%' }}
                  delay={2.2}
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── Bottom fade into next section ── */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-dark-900 to-transparent" />
    </section>
  )
}
