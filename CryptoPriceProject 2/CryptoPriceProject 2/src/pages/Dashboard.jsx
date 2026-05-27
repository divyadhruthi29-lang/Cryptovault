import Hero from '../components/Hero'
import StatsBar from '../components/StatsBar'
import CoinTable from '../components/CoinTable'

/**
 * Dashboard Page Component
 * This is a layout component that composes several smaller components together to form the main page.
 * It receives `coinsData`, `loading`, and `error` as props from the parent (App.jsx) and passes them down.
 */
export default function Dashboard({ coinsData, loading, error }) {
  return (
    // React Fragment (<> ... </>)
    // A common pattern in React to return multiple elements without adding an extra DOM node (like a <div>)
    <>
      {/* 
        Full-screen hero section.
        We pass `coinsData` as a prop so the Hero can display dynamic information if needed.
      */}
      <Hero coinsData={coinsData} />

      {/* 
        Horizontal scrollable global market stats.
        This component might fetch its own data or just display static layout.
      */}
      <StatsBar />

      {/* 
        Live coins table.
        We pass down the data, loading state, and any errors so the table can 
        conditionally render skeletons (loading UI), error messages, or the actual data.
      */}
      <CoinTable coinsData={coinsData} loading={loading} error={error} />
    </>
  )
}
