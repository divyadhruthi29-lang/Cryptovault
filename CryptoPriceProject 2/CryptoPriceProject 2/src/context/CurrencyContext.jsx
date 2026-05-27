import React, { createContext, useContext, useState } from 'react'

/**
 * 1. Create the Context
 * This creates a Context object for the selected currency. It allows us to avoid 
 * passing the `currency` prop down manually through every level of our component tree.
 */
const CurrencyContext = createContext()

/**
 * 2. Custom Hook
 * A helper hook to easily consume the CurrencyContext in any component.
 * Example usage: const { currency, symbol, setCurrency } = useCurrency();
 */
export const useCurrency = () => useContext(CurrencyContext)

/**
 * 3. Provider Component
 * Wraps the parts of the app that need access to the currency state.
 */
export const CurrencyProvider = ({ children }) => {
  // Local state to keep track of the currently selected currency (default is 'usd')
  const [currency, setCurrency] = useState('usd')

  // Helper function to derive the correct symbol based on the current currency state.
  // This is a "derived state" – we don't need to store it in a separate useState, 
  // we just calculate it on the fly when the component renders.
  const getSymbol = () => {
    switch (currency) {
      case 'inr': return '₹'
      case 'eur': return '€'
      case 'usd':
      default: return '$'
    }
  }

  // The value object contains the current state, the setter function, and the computed symbol.
  // We pass it to the Provider so any child component can read or update the currency.
  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, symbol: getSymbol() }}>
      {children}
    </CurrencyContext.Provider>
  )
}
