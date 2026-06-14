import { useEffect, useState } from 'react'

function QuoteGenerator() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchQuote = async () => {
    try {
      setLoading(true)

      const response = await fetch(
        'https://dummyjson.com/quotes/random'
      )

      const data = await response.json()

      setQuote({
        text: data.quote,
        author: data.author,
      })
    } catch (error) {
      console.error('Failed to fetch quote:', error)

      setQuote({
        text: 'Unable to fetch quote. Please try again.',
        author: 'System',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <div className="w-full max-w-md mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-6 md:p-8 shadow-xl hover:scale-[1.02] transition-transform duration-300">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-5 sm:mb-6 text-center">
        Random Quote
      </h2>

      <blockquote className="text-base sm:text-lg md:text-xl italic text-center min-h-32 flex items-center justify-center leading-relaxed px-2">
        {loading
          ? 'Loading...'
          : `"${quote?.text}"`}
      </blockquote>

      {!loading && quote && (
        <p className="text-right mt-4 text-sm sm:text-base text-gray-200">
          — {quote.author}
        </p>
      )}

      <button
        onClick={fetchQuote}
        disabled={loading}
        className="mt-6 w-full bg-white text-indigo-700 font-semibold py-2.5 sm:py-3 rounded-xl hover:bg-gray-100 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Loading...' : 'New Quote'}
      </button>
    </div>
  )
}

export default QuoteGenerator