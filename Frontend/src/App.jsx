import DigitalClock from './components/DigitalClock'
import QuoteGenerator from './components/QuoteGenerator'
import ColorPicker from './components/ColorPicker'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {/* Header */}
        <header className="text-center mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Utility Hub
          </h1>
        </header>

        {/* Utility Cards */}
        <main>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            <DigitalClock />
            <QuoteGenerator />
            <ColorPicker />
          </div>
        </main>

      </div>
    </div>
  )
}

export default App