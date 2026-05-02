'use client'

import { useState, useCallback } from 'react'

interface Color {
  hex: string
  r: number
  g: number
  b: number
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  const sNorm = s / 100
  const lNorm = l / 100
  const k = (n: number) => (n + h / 30) % 12
  const a = sNorm * Math.min(lNorm, 1 - lNorm)
  const f = (n: number) => lNorm - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))
  return {
    r: Math.round(f(0) * 255),
    g: Math.round(f(8) * 255),
    b: Math.round(f(4) * 255),
  }
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  )
}

function generateHarmoniousPalette(): Color[] {
  // Pick a random base hue, then distribute 5 colors evenly around the color wheel
  // with slight randomness in saturation and lightness for visual interest
  const baseHue = Math.floor(Math.random() * 360)
  const step = 360 / 5

  return Array.from({ length: 5 }, (_, i) => {
    const hue = (baseHue + i * step) % 360
    // Keep saturation reasonably vivid (55–80%) and lightness readable (40–65%)
    const saturation = 55 + Math.random() * 25
    const lightness = 40 + Math.random() * 25
    const { r, g, b } = hslToRgb(hue, saturation, lightness)
    return { hex: rgbToHex(r, g, b), r, g, b }
  })
}

export default function ColorPalette() {
  const [palette, setPalette] = useState<Color[]>(() => generateHarmoniousPalette())
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const handleGenerate = useCallback(() => {
    setPalette(generateHarmoniousPalette())
    setCopiedIndex(null)
  }, [])

  const handleCopy = useCallback(async (hex: string, index: number) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex((prev) => (prev === index ? null : prev)), 1800)
    } catch {
      // Fallback for environments without clipboard API
      const textarea = document.createElement('textarea')
      textarea.value = hex
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex((prev) => (prev === index ? null : prev)), 1800)
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
            Color Palette Generator
          </h1>
          <p className="text-slate-400 text-sm">
            Harmonious palettes built from evenly-spaced hues on the color wheel
          </p>
        </div>

        {/* Palette Grid */}
        <div className="grid grid-cols-5 gap-3 mb-8">
          {palette.map((color, index) => {
            const isCopied = copiedIndex === index
            return (
              <button
                key={index}
                onClick={() => handleCopy(color.hex, index)}
                className="group relative flex flex-col rounded-xl overflow-hidden shadow-lg border border-slate-700 hover:border-violet-500 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200 cursor-pointer"
                title={`Click to copy ${color.hex}`}
              >
                {/* Color Swatch */}
                <div
                  className="w-full h-36"
                  style={{ backgroundColor: color.hex }}
                />

                {/* Copied Overlay */}
                <div
                  className={`absolute inset-0 flex items-center justify-center bg-black/50 transition-opacity duration-200 ${
                    isCopied ? 'opacity-100' : 'opacity-0 group-hover:opacity-0'
                  }`}
                >
                  {isCopied && (
                    <span className="text-white font-semibold text-sm tracking-wide">
                      Copied!
                    </span>
                  )}
                </div>

                {/* Hover Copy Hint */}
                {!isCopied && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span className="text-white/90 text-xs font-medium">Copy</span>
                  </div>
                )}

                {/* Color Info */}
                <div className="bg-slate-800 px-2 py-2 flex flex-col gap-0.5">
                  <span className="text-white text-xs font-mono font-semibold tracking-wider">
                    {color.hex}
                  </span>
                  <span className="text-slate-400 text-[10px] font-mono leading-tight">
                    {color.r}, {color.g}, {color.b}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Generate Button */}
        <div className="flex justify-center">
          <button
            onClick={handleGenerate}
            className="px-8 py-3 bg-violet-600 hover:bg-violet-500 active:bg-violet-700 text-white font-semibold rounded-lg shadow-lg shadow-violet-900/40 hover:shadow-violet-800/50 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-150 tracking-wide"
          >
            Generate New Palette
          </button>
        </div>
      </div>
    </div>
  )
}
