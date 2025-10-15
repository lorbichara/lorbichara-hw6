import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import Header from './components/Header'

function App() {
  const [financialData, setFinancialData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call to fetch Plaid data
    const fetchFinancialData = async () => {
      try {
        const response = await fetch('/mock/plaid-data.json')
        const data = await response.json()
        setFinancialData(data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching financial data:', error)
        setLoading(false)
      }
    }

    // Simulate network delay
    setTimeout(() => {
      fetchFinancialData()
    }, 800)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Loading your financial data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {financialData ? (
          <Dashboard data={financialData} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">Unable to load financial data. Please try again.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
