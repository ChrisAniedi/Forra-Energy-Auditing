'use client'

import { useState, useCallback, useMemo } from 'react'
import type { ApplianceRow, AuditConfig, CalcResult, SystemType, BatteryType, PowerSituation } from '@/types'
import { calculateSystem } from '@/lib/engine'
import { generateId } from '@/lib/utils'
import { APPLIANCES, PROPERTY_PRESETS } from '@/data/appliances'

const DEFAULT_CONFIG: AuditConfig = {
  state: '',
  propertyType: '',
  powerSituation: '',
  monthlyBill: 0,
  generatorFuel: 0,
  gridHoursPerDay: 6,
  systemType: 'Hybrid',
  batteryType: 'Lithium',
}

export function useAudit() {
  const [rows, setRows] = useState<ApplianceRow[]>([])
  const [config, setConfig] = useState<AuditConfig>(DEFAULT_CONFIG)
  const [generalWatts, setGeneralWatts] = useState(0)
  const [generalHours, setGeneralHours] = useState(6)
  const [showResults, setShowResults] = useState(false)

  // ── Config updaters ──────────────────────────────────────────────────────────
  const updateConfig = useCallback(<K extends keyof AuditConfig>(key: K, value: AuditConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }, [])

  const setSystemType = useCallback((v: SystemType) => updateConfig('systemType', v), [updateConfig])
  const setBatteryType = useCallback((v: BatteryType) => updateConfig('batteryType', v), [updateConfig])
  const setPowerSituation = useCallback((v: PowerSituation) => updateConfig('powerSituation', v), [updateConfig])
  const setGridHours = useCallback((v: number) => updateConfig('gridHoursPerDay', v), [updateConfig])
  const setState = useCallback((v: string) => updateConfig('state', v), [updateConfig])
  const setPropertyType = useCallback((v: string) => {
    updateConfig('propertyType', v)
  }, [updateConfig])
  const setBill = useCallback((v: number) => updateConfig('monthlyBill', v), [updateConfig])
  const setFuel = useCallback((v: number) => updateConfig('generatorFuel', v), [updateConfig])

  // ── Appliance management ─────────────────────────────────────────────────────
  const addedIds = useMemo(() => new Set(rows.map((r) => r.id)), [rows])

  const toggleAppliance = useCallback((id: string) => {
    setRows((prev) => {
      if (prev.some((r) => r.id === id)) {
        return prev.filter((r) => r.id !== id)
      }
      const def = APPLIANCES.find((a) => a.id === id)
      if (!def) return prev
      return [
        ...prev,
        { rid: generateId(), id: def.id, name: def.name, icon: def.icon,
          watts: def.watts, qty: 1, hours: def.defaultHours, isCustom: false },
      ]
    })
  }, [])

  const addCustomAppliance = useCallback((name: string, watts: number, hours: number) => {
    if (!name || watts <= 0) return false
    setRows((prev) => [
      ...prev,
      { rid: generateId(), id: `custom_${generateId()}`, name, icon: '⚡',
        watts, qty: 1, hours, isCustom: true },
    ])
    return true
  }, [])

  const updateQty = useCallback((rid: string, delta: number) => {
    setRows((prev) =>
      prev.map((r) => r.rid === rid ? { ...r, qty: Math.max(1, r.qty + delta) } : r)
    )
  }, [])

  const updateHours = useCallback((rid: string, hours: number) => {
    setRows((prev) =>
      prev.map((r) => r.rid === rid ? { ...r, hours: Math.max(0.25, hours) } : r)
    )
  }, [])

  const removeRow = useCallback((rid: string) => {
    setRows((prev) => prev.filter((r) => r.rid !== rid))
  }, [])

  const applyPreset = useCallback((propertyType: string) => {
    const ids = PROPERTY_PRESETS[propertyType] ?? []
    const preset = ids.map((id) => {
      const def = APPLIANCES.find((a) => a.id === id)
      if (!def) return null
      return { rid: generateId(), id: def.id, name: def.name, icon: def.icon,
               watts: def.watts, qty: 1, hours: def.defaultHours, isCustom: false }
    }).filter(Boolean) as ApplianceRow[]
    setRows(preset)
  }, [])

  const clearRows = useCallback(() => setRows([]), [])

  // ── Derived values ───────────────────────────────────────────────────────────
  const totalWatts = useMemo(
    () => rows.reduce((s, r) => s + r.watts * r.qty, 0) + (generalWatts || 0),
    [rows, generalWatts]
  )

  const dailyKWh = useMemo(
    () => (rows.reduce((s, r) => s + r.watts * r.qty * r.hours, 0) + (generalWatts || 0) * (generalHours || 0)) / 1000,
    [rows, generalWatts, generalHours]
  )

  const canCalculate = rows.length > 0 || (generalWatts > 0 && generalHours > 0)

  // ── Calculation ──────────────────────────────────────────────────────────────
  const calcResult = useMemo<CalcResult | null>(() => {
    if (!canCalculate) return null
    return calculateSystem(rows, config, generalWatts, generalHours)
  }, [rows, config, generalWatts, generalHours, canCalculate])

  const triggerResults = useCallback(() => {
    if (canCalculate) setShowResults(true)
  }, [canCalculate])

  const recalculate = useCallback(() => {
    setShowResults(true)
  }, [])

  return {
    // State
    rows, config, generalWatts, generalHours, showResults,
    // Derived
    totalWatts, dailyKWh, canCalculate, calcResult, addedIds,
    // Config setters
    setState, setPropertyType, setSystemType, setBatteryType,
    setPowerSituation, setGridHours, setBill, setFuel,
    // Appliance actions
    toggleAppliance, addCustomAppliance, updateQty, updateHours, removeRow,
    applyPreset, clearRows,
    // General load
    setGeneralWatts, setGeneralHours,
    // Results
    triggerResults, recalculate, setShowResults,
  }
}
