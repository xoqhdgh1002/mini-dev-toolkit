'use client'

import { useState } from 'react'
import JsonFormatter from '@/components/JsonFormatter'
import ColorPalette from '@/components/ColorPalette'
import PasswordGenerator from '@/components/PasswordGenerator'

type TabId = 'json' | 'color' | 'password'

interface Tab {
  id: TabId
  label: string
  accent: string
  activeClasses: string
}

const TABS: Tab[] = [
  {
    id: 'json',
    label: 'JSON Formatter',
    accent: 'emerald',
    activeClasses:
      'border-emerald-500 text-emerald-400 bg-emerald-500/10',
  },
  {
    id: 'color',
    label: 'Color Palette',
    accent: 'violet',
    activeClasses:
      'border-violet-500 text-violet-400 bg-violet-500/10',
  },
  {
    id: 'password',
    label: 'Password Generator',
    accent: 'cyan',
    activeClasses:
      'border-cyan-500 text-cyan-400 bg-cyan-500/10',
  },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('json')

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl leading-none">🛠️</span>
            <h1 className="text-xl font-bold text-white tracking-tight">
              Mini Dev Toolkit
            </h1>
          </div>
          <p className="text-slate-400 text-sm sm:border-l sm:border-slate-700 sm:pl-4">
            Handy tools for everyday developer tasks
          </p>
        </div>
      </header>

      {/* Tab Bar */}
      <div className="border-b border-slate-800 bg-slate-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <nav className="flex gap-1 overflow-x-auto" aria-label="Tools">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-150
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900
                    ${
                      isActive
                        ? `${tab.activeClasses}`
                        : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-600'
                    }
                  `}
                  aria-selected={isActive}
                  role="tab"
                >
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Tool Panel */}
      <main className="flex-1">
        {activeTab === 'json' && <JsonFormatter />}
        {activeTab === 'color' && <ColorPalette />}
        {activeTab === 'password' && <PasswordGenerator />}
      </main>
    </div>
  )
}
