'use client'

import { useState } from 'react'
import { Calculator, Zap } from 'lucide-react'

export function UPSCalculator() {
  const [load, setLoad] = useState(1500)
  const [runtime, setRuntime] = useState(30)
  const [result, setResult] = useState<{
    vaRating: number
    batteryAh: number
  } | null>(null)

  const calculate = () => {
    const vaRating = Math.ceil((load * 1.4) / 100) * 100
    const batteryAh = Math.ceil((load * runtime) / (0.7 * 12 * 60) / 10) * 10
    setResult({ vaRating, batteryAh })
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="ups-load" className="block text-sm font-medium text-text-primary mb-1.5">
            Connected Load (Watts)
          </label>
          <input
            id="ups-load"
            type="range"
            min={200}
            max={10000}
            step={100}
            value={load}
            onChange={(e) => setLoad(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-sm text-text-secondary mt-1">{load} W</p>
        </div>
        <div>
          <label htmlFor="ups-runtime" className="block text-sm font-medium text-text-primary mb-1.5">
            Desired Runtime (minutes)
          </label>
          <input
            id="ups-runtime"
            type="range"
            min={5}
            max={240}
            step={5}
            value={runtime}
            onChange={(e) => setRuntime(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-sm text-text-secondary mt-1">{runtime} minutes</p>
        </div>
      </div>

      <button
        onClick={calculate}
        className="flex items-center justify-center gap-2 w-full rounded-lg bg-primary text-white px-6 py-3 font-semibold hover:bg-secondary transition-colors"
      >
        <Calculator className="size-4" />
        Calculate Estimate
      </button>

      {result && (
        <div className="rounded-xl border border-border-light bg-background-alt p-6 space-y-3">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="size-5 text-accent" />
            <h3 className="text-h4">Estimated UPS Sizing</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-text-secondary">Recommended UPS Rating</p>
              <p className="text-h3 text-primary">{result.vaRating} VA</p>
            </div>
            <div>
              <p className="text-text-secondary">Estimated Battery Capacity</p>
              <p className="text-h3 text-primary">{result.batteryAh} Ah @ 12V</p>
            </div>
          </div>
          <p className="text-caption text-text-secondary mt-2">
            * This is a rough estimate. Actual UPS sizing depends on power factor, surge current, and specific equipment requirements. Contact us for a professional assessment.
          </p>
        </div>
      )}
    </div>
  )
}
