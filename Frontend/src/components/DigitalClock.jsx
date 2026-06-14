import { useEffect, useState } from 'react'

function DigitalClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full max-w-md mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-6 md:p-8 shadow-xl text-center hover:scale-[1.02] transition-transform duration-300">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">
        Digital Clock
      </h2>

      <div className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider break-all">
        {time.toLocaleTimeString()}
      </div>

      <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-200">
        {time.toDateString()}
      </p>
    </div>
  )
}

export default DigitalClock