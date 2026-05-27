import { useState, useEffect } from 'react'
import axios from 'axios'
import { Routes, Route } from 'react-router-dom'
import Navbar    from './components/Navbar'
import Footer    from './components/Footer'
import SearchModal from './components/SearchModal'
import AuthModal from './components/AuthModal'
import { useCurrency } from './context/CurrencyContext'
import Dashboard from './pages/Dashboard'
import CoinDetails from './pages/CoinDetails'

/**
 * App is the root component of our application (rendered inside main.jsx).
 * It manages global UI state (modals), fetches the primary cryptocurrency data,
 * and sets up the routing for different pages.
 */
export default function App() {
  // useState Hook: Used to manage local state within a functional component.
  // It returns an array containing the current state value and a function to update it.
  const [isSearchOpen, setIsSearchOpen] = useState(false) // Controls visibility of the search modal
  const [isAuthOpen, setIsAuthOpen] = useState(false)     // Controls visibility of the login/signup modal
  
  // State for fetching and storing data
  const [coinsData, setCoinsData] = useState([])          // Holds the list of cryptocurrencies
  const [loading, setLoading] = useState(true)            // Tracks if the data is currently being fetched
  const [error, setError] = useState(null)                // Holds any error message if the fetch fails

  // Custom Hook from Context: Accesses the globally selected currency (e.g., 'usd', 'eur')
  // We use this so we don't have to pass the currency down manually through props.
  const { currency, symbol } = useCurrency()

  /**
   * useEffect Hook: Used to perform side effects in functional components.
   * Side effects include data fetching, manual DOM manipulations, or setting up subscriptions.
   * The dependency array [currency] tells React to re-run this effect ONLY when `currency` changes.
   */
  useEffect(() => {
    // We define an async function inside useEffect to handle the Promise returned by axios
    const fetchCoins = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Axios makes an HTTP GET request to the CoinGecko API.
        // We use template literals (``) to dynamically insert the selected currency.
        const response = await axios.get(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=100&page=1&sparkline=true`
        )
        
        if (!response.data || response.data.length === 0) {
          throw new Error('API returned an empty array. You might be rate-limited or the currency parameter is invalid.')
        }

        // We map over the raw API response to format the data into a structure
        // that is easier for our components to use.
        const mappedCoins = response.data.map((coin) => ({
          id: coin.id,
          rank: coin.market_cap_rank,
          name: coin.name,
          symbol: coin.symbol.toUpperCase(),
          logo: coin.image,
          price: coin.current_price,
          change24h: coin.price_change_percentage_24h,
          marketCap: coin.market_cap,
          volume24h: coin.total_volume,
          circulatingSupply: coin.circulating_supply,
          // Extract just the price array for the sparkline chart
          sparkline: coin.sparkline_in_7d ? coin.sparkline_in_7d.price : [],
        }))
        
        // Update the state with the newly formatted data
        setCoinsData(mappedCoins)
      } catch (err) {
        console.error('Error fetching coin data:', err)
        setError(err.message || 'Failed to fetch cryptocurrency data. Please try again later.')
      } finally {
        // finally block always runs after try/catch, ensuring loading state is turned off
        setLoading(false)
      }
    }

    // Call the async function
    fetchCoins()
  }, [currency]) // Re-fetch whenever the user changes the currency setting

  /**
   * Another useEffect Hook: This one sets up a global keyboard listener.
   * It listens for "Cmd+K" or "Ctrl+K" to open the search modal.
   * The empty dependency array [] means this effect runs exactly ONCE when the component mounts.
   */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault() // Prevent the browser's default behavior (like focusing the URL bar)
        setIsSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    
    // The cleanup function (returned from useEffect) runs when the component unmounts.
    // It is crucial to remove event listeners to prevent memory leaks.
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="min-h-screen bg-dark-900">
      {/* 
        Components receive data via "props" (properties).
        Here we pass down state values (isOpen, coinsData) and callback functions (onClose)
        so the child component can interact with the parent's state.
      */}
      
      {/* Search Modal */}
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        coinsData={coinsData} 
      />

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />

      {/* Fixed top navigation */}
      <Navbar 
        onSearchClick={() => setIsSearchOpen(true)} 
        onAuthClick={() => setIsAuthOpen(true)} 
      />

      {/* Main content with Routing */}
      <main>
        {/* 
          Routes & Route (from react-router-dom) enable navigation.
          Depending on the current URL path, a specific component is rendered.
        */}
        <Routes>
          {/* Default path ("/") renders the Dashboard page */}
          <Route path="/" element={<Dashboard coinsData={coinsData} loading={loading} error={error} />} />
          
          {/* Dynamic path ("/coin/:id") renders CoinDetails. 
              The ":id" is a URL parameter that CoinDetails can access (e.g., /coin/bitcoin) */}
          <Route path="/coin/:id" element={<CoinDetails />} />
        </Routes>
      </main>

      {/* Site footer */}
      <Footer />
    </div>
  )
}
