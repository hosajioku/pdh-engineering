'use client'

import { useState } from 'react'
import { Calculator, Plus, Trash2 } from 'lucide-react'

interface Appliance {
  name: string
  watts: number
  quantity: number
  hoursPerDay: number
}

const suggestions = [
  { name: 'LED Bulb', watts: 10 },
  { name: 'Ceiling Fan', watts: 75 },
  { name: 'TV (32")', watts: 60 },
  { name: 'Laptop', watts: 65 },
  { name: 'Refrigerator', watts: 150 },
  { name: 'Air Conditioner (1.5 HP)', watts: 1500 },
  { name: 'Deep Freezer', watts: 300 },
  { name: 'Washing Machine', watts: 500 },
  { name: 'Microwave', watts: 1000 },
  { name: 'Water Pump (1 HP)', watts: 750 },
]

export function LoadCalculator() {
  const [appliances, setAppliances] = useState<Appliance[]>([
    { name: '', watts: 0, quantity: 1, hoursPerDay: 1 },
  ])

  const [result, setResult] = useState<{
    totalWatts: number
    dailyWh: number
    monthlyKwh: number
  } | null>(null)

  const addAppliance = () => {
    setAppliances([...appliances, { name: '', watts: 0, quantity: 1, hoursPerDay: 1 }])
  }

  const removeAppliance = (index: number) => {
    setAppliances(appliances.filter((_, i) => i !== index))
  }

  const updateAppliance = (index: number, field: keyof Appliance, value: string | number) => {
    const updated = [...appliances]
    ;(updated[index] as unknown as Record<string, unknown>)[field] = value
    setAppliances(updated)
  }

  const selectSuggestion = (suggestion: { name: string; watts: number }) => {
    setAppliances([...appliances, { name: suggestion.name, watts: suggestion.watts, quantity: 1, hoursPerDay: 4 }])
  }

  const calculate = () => {
    let totalWatts = 0
    let dailyWh = 0

    for (const app of appliances) {
      const w = app.watts * app.quantity
      totalWatts += w
      dailyWh += w * app.hoursPerDay
    }

    setResult({
      totalWatts,
      dailyWh,
      monthlyKwh: Math.round((dailyWh * 30) / 1000),
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-text-primary mb-3">Quick Add Common Appliances</p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s.name}
              type="button"
              onClick={() => selectSuggestion(s)}
              className="rounded-lg border border-border-medium bg-white px-3 py-1.5 text-caption text-text-secondary hover:border-primary/30 hover:text-primary transition-colors"
            >
              + {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {appliances.map((app, i) => (
          <div key={i} className="flex flex-wrap items-end gap-3 rounded-lg border border-border-light bg-white p-3">
            <div className="flex-1 min-w-[140px]">
              <label className="block text-caption text-text-secondary mb-1">Appliance</label>
              <input
                type="text"
                value={app.name}
                onChange={(e) => updateAppliance(i, 'name', e.target.value)}
                placeholder="Appliance name"
                className="w-full rounded-md border border-border-medium bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              />
            </div>
            <div className="w-20">
              <label className="block text-caption text-text-secondary mb-1">Watts</label>
              <input
                type="number"
                min={1}
                value={app.watts || ''}
                onChange={(e) => updateAppliance(i, 'watts', Number(e.target.value))}
                className="w-full rounded-md border border-border-medium bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              />
            </div>
            <div className="w-20">
              <label className="block text-caption text-text-secondary mb-1">Qty</label>
              <input
                type="number"
                min={1}
                value={app.quantity}
                onChange={(e) => updateAppliance(i, 'quantity', Number(e.target.value))}
                className="w-full rounded-md border border-border-medium bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              />
            </div>
            <div className="w-24">
              <label className="block text-caption text-text-secondary mb-1">Hrs/Day</label>
              <input
                type="number"
                min={0}
                max={24}
                value={app.hoursPerDay}
                onChange={(e) => updateAppliance(i, 'hoursPerDay', Number(e.target.value))}
                className="w-full rounded-md border border-border-medium bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              />
            </div>
            <button
              type="button"
              onClick={() => removeAppliance(i)}
              className="p-2 rounded-md hover:bg-error/10 text-text-secondary hover:text-error transition-colors"
              aria-label="Remove appliance"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addAppliance}
        className="flex items-center gap-2 text-sm font-medium text-primary hover:text-secondary transition-colors"
      >
        <Plus className="size-4" /> Add Another Appliance
      </button>

      <button
        onClick={calculate}
        className="flex items-center justify-center gap-2 w-full rounded-lg bg-primary text-white px-6 py-3 font-semibold hover:bg-secondary transition-colors"
      >
        <Calculator className="size-4" />
        Calculate Total Load
      </button>

      {result && (
        <div className="rounded-xl border border-border-light bg-background-alt p-6 space-y-3">
          <h3 className="text-h4">Load Summary</h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-text-secondary">Total Connected Load</p>
              <p className="text-h3 text-primary">{result.totalWatts.toLocaleString()} W</p>
            </div>
            <div>
              <p className="text-text-secondary">Daily Energy Use</p>
              <p className="text-h3 text-primary">{result.dailyWh.toLocaleString()} Wh</p>
            </div>
            <div>
              <p className="text-text-secondary">Monthly Estimate</p>
              <p className="text-h3 text-primary">{result.monthlyKwh.toLocaleString()} kWh</p>
            </div>
          </div>
          <p className="text-caption text-text-secondary mt-2">
            * This is a rough estimate. Actual consumption depends on usage patterns, appliance efficiency, and power quality. Contact us for a professional energy audit.
          </p>
        </div>
      )}
    </div>
  )
}
