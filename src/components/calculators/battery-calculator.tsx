'use client'

import { useState } from 'react'
import { Calculator, BatteryCharging } from 'lucide-react'

export function BatteryCalculator() {
  const [load, setLoad] = useState(1000)
  const [hours, setHours] = useState(8)
  const [voltage, setVoltage] = useState(24)
  const [result, setResult] = useState<{
    totalAh: number
    recommendedAh: number
    batteries: number
    batteryBank: string
  } | null>(null)

  const calculate = () => {
    const totalWh = load * hours
    const totalAh = totalWh / voltage
    const recommendedAh = Math.ceil(totalAh / 0.5 / 50) * 50
    const batterySize = 200
    const batteries = Math.ceil(recommendedAh / batterySize)
    const seriesCount = voltage === 24 ? 2 : 1
    const parallelCount = Math.ceil(batteries / seriesCount)
    const bankDesc = `${batteries} × 12V ${batterySize}Ah (${seriesCount}S${parallelCount}P)`

    setResult({
      totalAh: Math.round(totalAh),
      recommendedAh,
      batteries,
      batteryBank: bankDesc,
    })
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="bat-load" className="block text-sm font-medium text-text-primary mb-1.5">
            Load (Watts)
          </label>
          <input
            id="bat-load"
            type="range"
            min={100}
            max={10000}
            step={100}
            value={load}
            onChange={(e) => setLoad(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-sm text-text-secondary mt-1">{load} W</p>
        </div>
        <div>
          <label htmlFor="bat-hours" className="block text-sm font-medium text-text-primary mb-1.5">
            Backup Hours
          </label>
          <input
            id="bat-hours"
            type="range"
            min={1}
            max={24}
            step={1}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-sm text-text-secondary mt-1">{hours} hours</p>
        </div>
        <div>
          <label htmlFor="bat-voltage" className="block text-sm font-medium text-text-primary mb-1.5">
            System Voltage
          </label>
          <select
            id="bat-voltage"
            value={voltage}
            onChange={(e) => setVoltage(Number(e.target.value))}
            className="w-full rounded-lg border border-border-medium bg-white px-4 py-3 text-body focus-visible:outline-2 focus-visible:outline-primary transition-colors"
          >
            <option value={12}>12V</option>
            <option value={24}>24V</option>
            <option value={48}>48V</option>
          </select>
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
            <BatteryCharging className="size-5 text-accent" />
            <h3 className="text-h4">Estimated Battery Bank</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-text-secondary">Total Capacity Required</p>
              <p className="text-h3 text-primary">{result.totalAh} Ah</p>
            </div>
            <div>
              <p className="text-text-secondary">Recommended (50% DoD)</p>
              <p className="text-h3 text-primary">{result.recommendedAh} Ah</p>
            </div>
            <div className="col-span-2">
              <p className="text-text-secondary">Battery Bank Recommendation</p>
              <p className="text-h4 text-primary">{result.batteryBank}</p>
            </div>
          </div>
          <p className="text-caption text-text-secondary mt-2">
            * This is a rough estimate assuming 50% depth of discharge for lead-acid batteries. Lithium batteries allow 80%+ DoD. Contact us for a professional assessment.
          </p>
        </div>
      )}
    </div>
  )
}
