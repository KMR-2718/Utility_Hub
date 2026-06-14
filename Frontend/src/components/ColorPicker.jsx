import { useState } from 'react'

function ColorPicker() {
  const [color, setColor] = useState('#6366f1')

  return (
    <div className="w-full max-w-md mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-6 md:p-8 shadow-xl hover:scale-[1.02] transition-transform duration-300">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-5 sm:mb-6 text-center">
        Color Picker
      </h2>

      <div
        className="h-32 sm:h-40 md:h-48 rounded-2xl shadow-inner mb-6 border border-white/20 transition-colors duration-300"
        style={{ backgroundColor: color }}
      />

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="w-full h-12 sm:h-14 cursor-pointer rounded-xl overflow-hidden border border-white/20 bg-transparent"
      />

      <p className="text-center mt-5 text-sm sm:text-base font-semibold break-all">
        Selected Color:
        <span className="ml-2 font-mono">
          {color.toUpperCase()}
        </span>
      </p>
    </div>
  )
}

export default ColorPicker