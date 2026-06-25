'use client'

import { useState } from 'react'
import { Calculator, Sun } from 'lucide-react'

export function SolarCalculator() {
  const [load, setLoad] = useState(5000)
  const [sunHours, setSunHours] = useState(5)
  const [result, setResult] = useState<{
    panels: number
    systemSize: number
    savings: string
  } | null>(null)

  const calculate = () => {
    const systemSize = load / 1000
    const panelPower = 0.55
    const panels = Math.ceil((load / (sunHours * 1000)) / panelPower)
    const monthlyKwh = load / 1000 * sunHours * 30
    const savings = (monthlyKwh * 60).toLocaleString()
    setResult({ panels, systemSize, savings })
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="solar-load" className="block text-sm font-medium text-text-primary mb-1.5">
            Daily Energy Consumption (Wh)
          </label>
          <input
            id="solar-load"
            type="range"
            min={1000}
            max={50000}
            step={500}
            value={load}
            onChange={(e) => setLoad(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-sm text-text-secondary mt-1">{load.toLocaleString()} Wh/day</p>
        </div>
        <div>
          <label htmlFor="solar-sun" className="block text-sm font-medium text-text-primary mb-1.5">
            Peak Sun Hours (Nigeria average: 4–6)
          </label>
          <input
            id="solar-sun"
            type="range"
            min={3}
            max={8}
            step={0.5}
            value={sunHours}
            onChange={(e) => setSunHours(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-sm text-text-secondary mt-1">{sunHours} hours/day</p>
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
            <Sun className="size-5 text-accent" />
            <h3 className="text-h4">Estimated Solar System</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-text-secondary">System Size</p>
              <p className="text-h3 text-primary">{result.systemSize.toFixed(1)} kW</p>
            </div>
            <div>
              <p className="text-text-secondary">550W Panels Needed</p>
              <p className="text-h3 text-primary">{result.panels}</p>
            </div>
            <div className="col-span-2">
              <p className="text-text-secondary">Estimated Monthly Savings</p>
              <p className="text-h3 text-accent-dark">₦{result.savings}/month</p>
            </div>
          </div>
          <p className="text-caption text-text-secondary mt-2">
            * This is a rough estimate. Actual system design depends on roof space, orientation, shading, and load profile. Contact us for a professional site assessment.
          </p>
        </div>
      )}
    </div>
  )
}
