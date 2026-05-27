// src/utils/formatters.js
// ─────────────────────────────────────────────────────────────
// Pure helper functions for formatting numbers and strings.
// ─────────────────────────────────────────────────────────────

/**
 * UTILITY FUNCTIONS
 * This file contains "Pure Functions". Given the same input, they always return the same output.
 * They don't have side effects and they don't depend on React state.
 * Keeping these logic pieces outside of components makes the components cleaner and the logic easier to test.
 */

/**
 * Format a price with commas and appropriate decimal places.
 * e.g. 67284.52 → "$67,284.52"
 *      0.5842   → "$0.5842"
 */
export function formatPrice(value, symbol = '$') {
  if (value === undefined || value === null) return '—'
  
  // If the coin is worth less than a dollar, show 4 decimal places for precision
  if (value < 1) {
    return symbol + value.toFixed(4)
  }
  
  // toLocaleString automatically adds commas for thousands, millions, etc.
  return symbol + value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

/**
 * Format large numbers into readable form (Trillions, Billions, Millions).
 * e.g. 1323000000000 → "$1.32T"
 *      38200000000   → "$38.2B"
 */
export function formatLargeNumber(value, symbol = '$') {
  if (value === undefined || value === null) return '—'
  
  // Using scientific notation (1e12 = 1 followed by 12 zeros = 1 Trillion)
  if (value >= 1e12) return symbol + (value / 1e12).toFixed(2) + 'T'
  if (value >= 1e9)  return symbol + (value / 1e9).toFixed(1) + 'B'
  if (value >= 1e6)  return symbol + (value / 1e6).toFixed(1) + 'M'
  
  return symbol + value.toLocaleString('en-US')
}

/**
 * Format circulating supply with the coin's symbol.
 * e.g. 19700000, "BTC" → "19.70M BTC"
 */
export function formatSupply(value, symbol) {
  if (value >= 1e9)  return (value / 1e9).toFixed(2) + 'B ' + symbol
  if (value >= 1e6)  return (value / 1e6).toFixed(2) + 'M ' + symbol
  return value.toLocaleString('en-US') + ' ' + symbol
}

/**
 * Format a percentage change with an explicit + or - sign.
 * e.g. 2.41  → "+2.41%"
 *      -1.24 → "-1.24%"
 */
export function formatChange(value) {
  if (value === undefined || value === null) return '—'
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}
