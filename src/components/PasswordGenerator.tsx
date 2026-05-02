'use client'

import { useState, useCallback } from 'react'

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
const NUMBERS = '0123456789'
const SYMBOLS = '!@#$%^&*'

type Strength = 'weak' | 'medium' | 'strong' | 'very strong'

interface Options {
  uppercase: boolean
  lowercase: boolean
  numbers: boolean
  symbols: boolean
}

function buildCharset(options: Options): string {
  let charset = ''
  if (options.uppercase) charset += UPPERCASE
  if (options.lowercase) charset += LOWERCASE
  if (options.numbers) charset += NUMBERS
  if (options.symbols) charset += SYMBOLS
  return charset
}

function generatePassword(length: number, options: Options): string {
  const charset = buildCharset(options)
  if (charset.length === 0) return ''

  // Guarantee at least one character from each selected category
  const required: string[] = []
  if (options.uppercase) required.push(UPPERCASE[Math.floor(Math.random() * UPPERCASE.length)])
  if (options.lowercase) required.push(LOWERCASE[Math.floor(Math.random() * LOWERCASE.length)])
  if (options.numbers) required.push(NUMBERS[Math.floor(Math.random() * NUMBERS.length)])
  if (options.symbols) required.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)])

  const remaining = Array.from({ length: length - required.length }, () =>
    charset[Math.floor(Math.random() * charset.length)]
  )

  // Shuffle required + remaining
  const combined = [...required, ...remaining]
  for (let i = combined.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[combined[i], combined[j]] = [combined[j], combined[i]]
  }

  return combined.join('')
}

function calcStrength(password: string, options: Options): Strength {
  if (password.length === 0) return 'weak'

  const activeCount = [
    options.uppercase,
    options.lowercase,
    options.numbers,
    options.symbols,
  ].filter(Boolean).length

  const score =
    (password.length >= 16 ? 2 : password.length >= 12 ? 1 : 0) +
    (password.length >= 32 ? 1 : 0) +
    activeCount

  if (score >= 6) return 'very strong'
  if (score >= 4) return 'strong'
  if (score >= 2) return 'medium'
  return 'weak'
}

const STRENGTH_CONFIG: Record<
  Strength,
  { label: string; color: string; width: string; bars: number }
> = {
  weak: {
    label: 'Weak',
    color: 'bg-red-500',
    width: 'w-1/4',
    bars: 1,
  },
  medium: {
    label: 'Medium',
    color: 'bg-yellow-400',
    width: 'w-2/4',
    bars: 2,
  },
  strong: {
    label: 'Strong',
    color: 'bg-cyan-400',
    width: 'w-3/4',
    bars: 3,
  },
  'very strong': {
    label: 'Very Strong',
    color: 'bg-green-400',
    width: 'w-full',
    bars: 4,
  },
}

interface CheckboxRowProps {
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

function CheckboxRow({ id, label, checked, onChange }: CheckboxRowProps) {
  return (
    <label
      htmlFor={id}
      className="flex items-center gap-3 cursor-pointer select-none group"
    >
      <div className="relative flex items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div
          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors duration-150 ${
            checked
              ? 'bg-blue-500 border-blue-500'
              : 'bg-slate-700 border-slate-500 group-hover:border-blue-400'
          }`}
        >
          {checked && (
            <svg
              className="w-3 h-3 text-white"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="1.5,6 4.5,9 10.5,3" />
            </svg>
          )}
        </div>
      </div>
      <span className="text-slate-300 text-sm group-hover:text-white transition-colors duration-150">
        {label}
      </span>
    </label>
  )
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(16)
  const [options, setOptions] = useState<Options>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
  })
  const [password, setPassword] = useState<string>(() =>
    generatePassword(16, {
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: false,
    })
  )
  const [copied, setCopied] = useState(false)

  const activeCount = Object.values(options).filter(Boolean).length

  const handleGenerate = useCallback(() => {
    if (activeCount === 0) return
    setPassword(generatePassword(length, options))
    setCopied(false)
  }, [length, options, activeCount])

  const handleCopy = useCallback(async () => {
    if (!password) return
    await navigator.clipboard.writeText(password)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }, [password])

  const handleOption = (key: keyof Options) => (checked: boolean) => {
    // Prevent unchecking the last active option
    const next = { ...options, [key]: checked }
    if (!checked && Object.values(next).every((v) => !v)) return
    setOptions(next)
  }

  const strength = calcStrength(password, options)
  const { label: strengthLabel, color: strengthColor, bars: strengthBars } =
    STRENGTH_CONFIG[strength]

  // Slider fill percentage
  const sliderPct = ((length - 8) / (64 - 8)) * 100

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 p-6 space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">
            Password Generator
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">
            Create a secure, random password
          </p>
        </div>

        {/* Password Display */}
        <div className="relative bg-slate-900 rounded-xl border border-slate-600 px-4 py-3 flex items-center gap-3">
          <span
            className="flex-1 font-mono text-sm text-cyan-300 tracking-widest break-all leading-relaxed min-h-[1.25rem]"
          >
            {password || (
              <span className="text-slate-500 italic">
                Select at least one option
              </span>
            )}
          </span>
          <button
            onClick={handleCopy}
            disabled={!password}
            title="Copy to clipboard"
            className={`shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all duration-150 ${
              copied
                ? 'bg-green-500/20 border-green-500 text-green-400'
                : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed'
            }`}
          >
            {copied ? (
              <>
                <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="2,8 6,12 14,4" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="5" width="9" height="9" rx="2" />
                  <path d="M11 5V3a2 2 0 0 0-2-2H3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>

        {/* Strength Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium uppercase tracking-wider">
              Strength
            </span>
            <span
              className={`font-semibold transition-colors duration-300 ${
                strength === 'weak'
                  ? 'text-red-400'
                  : strength === 'medium'
                  ? 'text-yellow-400'
                  : strength === 'strong'
                  ? 'text-cyan-400'
                  : 'text-green-400'
              }`}
            >
              {strengthLabel}
            </span>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((bar) => (
              <div
                key={bar}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  bar <= strengthBars ? strengthColor : 'bg-slate-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Length Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-300 font-medium">Length</span>
            <span className="text-sm font-bold text-white tabular-nums bg-slate-700 px-2.5 py-0.5 rounded-md">
              {length}
            </span>
          </div>
          <div className="relative">
            <input
              type="range"
              min={8}
              max={64}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${sliderPct}%, #334155 ${sliderPct}%, #334155 100%)`,
              }}
              className="
                w-full h-2 rounded-full appearance-none cursor-pointer outline-none
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:w-5
                [&::-webkit-slider-thumb]:h-5
                [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:bg-white
                [&::-webkit-slider-thumb]:border-2
                [&::-webkit-slider-thumb]:border-blue-500
                [&::-webkit-slider-thumb]:shadow-md
                [&::-webkit-slider-thumb]:cursor-pointer
                [&::-webkit-slider-thumb]:transition-transform
                [&::-webkit-slider-thumb]:hover:scale-110
                [&::-moz-range-thumb]:w-5
                [&::-moz-range-thumb]:h-5
                [&::-moz-range-thumb]:rounded-full
                [&::-moz-range-thumb]:bg-white
                [&::-moz-range-thumb]:border-2
                [&::-moz-range-thumb]:border-blue-500
                [&::-moz-range-thumb]:cursor-pointer
              "
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1 px-0.5">
              <span>8</span>
              <span>64</span>
            </div>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-3">
          <span className="text-sm text-slate-300 font-medium">Include</span>
          <div className="grid grid-cols-2 gap-y-3 gap-x-4">
            <CheckboxRow
              id="uppercase"
              label="Uppercase (A-Z)"
              checked={options.uppercase}
              onChange={handleOption('uppercase')}
            />
            <CheckboxRow
              id="lowercase"
              label="Lowercase (a-z)"
              checked={options.lowercase}
              onChange={handleOption('lowercase')}
            />
            <CheckboxRow
              id="numbers"
              label="Numbers (0-9)"
              checked={options.numbers}
              onChange={handleOption('numbers')}
            />
            <CheckboxRow
              id="symbols"
              label="Symbols (!@#$...)"
              checked={options.symbols}
              onChange={handleOption('symbols')}
            />
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={activeCount === 0}
          className="
            w-full py-3 rounded-xl font-semibold text-sm tracking-wide
            bg-gradient-to-r from-blue-600 to-cyan-500
            hover:from-blue-500 hover:to-cyan-400
            active:scale-[0.98]
            text-white shadow-lg shadow-blue-900/40
            transition-all duration-150
            disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
          "
        >
          Generate Password
        </button>

      </div>
    </div>
  )
}
