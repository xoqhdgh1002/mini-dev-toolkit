'use client'

import { useState } from 'react'

export default function JsonFormatter() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  function handleFormat() {
    setError('')
    setOutput('')

    if (!input.trim()) {
      setError('Input is empty.')
      return
    }

    try {
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed, null, 2))
    } catch (e) {
      setError((e as SyntaxError).message)
    }
  }

  async function handleCopy() {
    if (!output) return
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-emerald-400 mb-6">JSON Formatter</h1>

        {/* Input area */}
        <div className="mb-4">
          <label
            htmlFor="json-input"
            className="block text-sm font-medium text-slate-400 mb-2"
          >
            Input
          </label>
          <textarea
            id="json-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Paste your JSON here...'
            rows={10}
            className="w-full rounded-lg bg-slate-800 border border-slate-700 text-slate-100
                       placeholder-slate-500 p-3 font-mono text-sm resize-y
                       focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>

        {/* Format button */}
        <div className="mb-4">
          <button
            onClick={handleFormat}
            className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500
                       text-white font-semibold transition-colors duration-150
                       focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Format
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg bg-red-900/40 border border-red-700 px-4 py-3">
            <span className="mt-0.5 text-red-400 text-sm font-semibold shrink-0">Error:</span>
            <span className="text-red-300 text-sm font-mono break-all">{error}</span>
          </div>
        )}

        {/* Output area */}
        {output && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-slate-400">Output</label>
              <button
                onClick={handleCopy}
                className="px-3 py-1 rounded-md bg-slate-700 hover:bg-slate-600
                           text-sm font-medium text-slate-200 transition-colors duration-150
                           focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                {copied ? (
                  <span className="text-emerald-400">Copied!</span>
                ) : (
                  'Copy'
                )}
              </button>
            </div>
            <pre
              className="w-full rounded-lg bg-slate-800 border border-slate-700
                         text-slate-100 p-4 font-mono text-sm overflow-auto whitespace-pre"
            >
              {output}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}
