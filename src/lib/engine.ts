import type { ApplianceRow, AuditConfig, CalcResult, BatteryType } from '@/types'
import { getPSH } from '@/data/nigeria'

// ─── Constants ────────────────────────────────────────────────────────────────

const INVERTER_EFFICIENCY = 0.9
const PANEL_EFFICIENCY = 0.75

const KVA_STEPS = [1.5, 2, 3, 3.5, 5, 7.5, 10, 15, 20]
const BATTERY_KWH_STEPS = [2.4, 5, 10, 15, 20, 30, 40, 50]

const DOD_MAP: Record<BatteryType, number> = {
  Lithium: 0.85,
  GEL: 0.5,
  Tubular: 0.5,
}

const BATTERY_COST_PER_KWH: Record<BatteryType, number> = {
  Lithium: 120_000,
  GEL: 55_000,
  Tubular: 50_000,
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function roundUpToStep(value: number, steps: number[]): number {
  return steps.find((s) => s >= value) ?? Math.ceil(value / 5) * 5
}

/** Auto-select panel wattage based on system peak load */
function autoPanelWatts(totalWatts: number): number {
  if (totalWatts <= 2_000) return 400
  if (totalWatts <= 4_000) return 550
  if (totalWatts <= 7_000) return 600
  return 650
}

/** Panel cost per unit */
function panelUnitCost(watts: number): number {
  return watts >= 600 ? 145_000 : 120_000
}

/** Inverter base cost by kVA rating */
function inverterCost(kva: number): number {
  if (kva <= 3) return 350_000
  if (kva <= 5) return 650_000
  if (kva <= 7.5) return 1_100_000
  return 1_800_000
}

// ─── Main Engine ──────────────────────────────────────────────────────────────

export function calculateSystem(
  rows: ApplianceRow[],
  config: AuditConfig,
  generalWatts: number,
  generalHours: number
): CalcResult | null {
  // Build effective load including general
  const allRows = [
    ...rows,
    ...(generalWatts > 0 && generalHours > 0
      ? [{ rid: 'general', id: 'general', name: 'General / Misc.', icon: '⚙️',
           watts: generalWatts, qty: 1, hours: generalHours, isCustom: false }]
      : []),
  ]

  const totalWatts = allRows.reduce((s, r) => s + r.watts * r.qty, 0)
  const dailyWh = allRows.reduce((s, r) => s + r.watts * r.qty * r.hours, 0)

  if (totalWatts === 0) return null

  // ── Inverter ──
  const rawKVA = totalWatts / 0.8 / 1_000
  const recKVA = roundUpToStep(rawKVA, KVA_STEPS)
  const recKW = +(recKVA * 0.8).toFixed(2)

  // ── Battery ──
  const dod = DOD_MAP[config.batteryType]
  const gridH = config.gridHoursPerDay
  // More grid = less battery needed. Off-grid gets 1.5-day autonomy
  const backupHours =
    config.systemType === 'Off-grid' ? 36 : Math.max(12, 24 - gridH)
  const battKWh = (dailyWh * (backupHours / 24)) / dod / INVERTER_EFFICIENCY / 1_000
  const recBattKWh = roundUpToStep(battKWh, BATTERY_KWH_STEPS)
  const battUsableWh = recBattKWh * 1_000 * dod

  // ── Panels ──
  const psh = getPSH(config.state)
  const panelWatts = autoPanelWatts(totalWatts)
  const rawPanels = dailyWh / (psh * PANEL_EFFICIENCY) / panelWatts
  const numPanels = Math.ceil(rawPanels) + 2 // +2 cloudy-day buffer
  const dailyProduction = numPanels * panelWatts * psh * PANEL_EFFICIENCY

  // ── Runtime ──
  const fullLoadRuntime = totalWatts > 0
    ? parseFloat((battUsableWh / totalWatts).toFixed(1))
    : 0
  const avgDailyW = dailyWh / 24
  const avgLoadRuntime = avgDailyW > 0
    ? parseFloat((battUsableWh / avgDailyW).toFixed(1))
    : 0

  // ── Costs ──
  const invCost = inverterCost(recKVA)
  const battCost = recBattKWh * BATTERY_COST_PER_KWH[config.batteryType]
  const panelCost = numPanels * panelUnitCost(panelWatts)
  const accessories = 80_000 + numPanels * 5_000
  const installation = Math.max(150_000, (invCost + battCost + panelCost) * 0.15)
  const totalCost = invCost + battCost + panelCost + accessories + installation

  // ── Savings ──
  const monthlySavings = config.monthlyBill + config.generatorFuel
  const annualSavings = monthlySavings * 12
  const paybackYears = annualSavings > 0 ? totalCost / annualSavings : null
  const net5Year = annualSavings * 5 - totalCost
  const net10Year = annualSavings * 10 - totalCost
  const net25Year = annualSavings * 25 - totalCost

  return {
    totalWatts,
    dailyWh,
    dailyKWh: dailyWh / 1_000,
    recKVA,
    recKW,
    invCost,
    dod,
    backupHours,
    gridHoursPerDay: gridH,
    battKWh,
    recBattKWh,
    battCost,
    battUsableWh,
    psh,
    numPanels,
    panelWatts,
    dailyProduction,
    panelCost,
    fullLoadRuntime,
    avgLoadRuntime,
    accessories,
    installation,
    totalCost,
    monthlySavings,
    annualSavings,
    paybackYears,
    net5Year,
    net10Year,
    net25Year,
    state: config.state,
  }
}

// ─── Financing ────────────────────────────────────────────────────────────────

/** Monthly repayment using reducing-balance method at 2.5%/month (indicative) */
export function calculateMonthlyPayment(balance: number, months: number): number {
  const r = 0.025
  if (balance <= 0 || months <= 0) return 0
  return (balance * r) / (1 - Math.pow(1 + r, -months))
}

// ─── Insights ────────────────────────────────────────────────────────────────

export function buildInsights(
  rows: ApplianceRow[],
  calc: CalcResult
) {
  const insights: Array<{ icon: string; tag: string; color: string; text: string }> = []

  // Top load
  const sorted = [...rows].sort(
    (a, b) => b.watts * b.qty * b.hours - a.watts * a.qty * a.hours
  )
  if (sorted[0] && calc.dailyWh > 0) {
    const pct = ((sorted[0].watts * sorted[0].qty * sorted[0].hours) / calc.dailyWh * 100).toFixed(0)
    insights.push({
      icon: '📊', tag: 'Top Load', color: '#6366F1',
      text: `Your ${sorted[0].name} (×${sorted[0].qty}) accounts for ${pct}% of daily energy — it's the primary driver of your system size.`,
    })
  }

  // AC tip
  const acs = rows.filter((r) => r.id.startsWith('ac'))
  if (acs.length) {
    const acWh = acs.reduce((s, r) => s + r.watts * r.qty * r.hours, 0)
    const pct = calc.dailyWh > 0 ? ((acWh / calc.dailyWh) * 100).toFixed(0) : 0
    insights.push({
      icon: '❄️', tag: 'Optimisation Tip', color: '#1A7A4A',
      text: `Air conditioner${acs.length > 1 ? 's' : ''} consume ${pct}% of your energy. Running them between 10am–3pm (peak sun hours) uses solar directly, saving battery charge for the evening.`,
    })
  }

  // Panel surplus/deficit
  const over = calc.dailyProduction > calc.dailyWh
  insights.push({
    icon: over ? '✅' : '⚡', tag: over ? 'System Surplus' : 'Notice', color: over ? '#1A7A4A' : '#F5A623',
    text: over
      ? `Your ${calc.numPanels} panels produce ~${(calc.dailyProduction / 1_000).toFixed(1)}kWh/day — ${((calc.dailyProduction / calc.dailyWh - 1) * 100).toFixed(0)}% more than you consume. Surplus charges your battery faster on clear days.`
      : `Your panels produce ~${(calc.dailyProduction / 1_000).toFixed(1)}kWh vs your ${calc.dailyKWh.toFixed(1)}kWh daily need. Consider increasing usage on sunny days or adding one extra panel.`,
  })

  // Fridge accuracy
  const fridge = rows.find((r) => r.id === 'fridge')
  if (fridge && fridge.hours < 18) {
    insights.push({
      icon: '🧊', tag: 'Accuracy Notice', color: '#8B5CF6',
      text: `Fridges typically run 20–24h/day cycling on and off. Yours is set to ${fridge.hours}h — update to 20h for a more accurate battery recommendation.`,
    })
  }

  // High inverter warning
  if (calc.recKVA >= 5) {
    insights.push({
      icon: '⚠️', tag: 'Load Management', color: '#B45309',
      text: `A ${calc.recKVA}kVA inverter is required for your load. Avoid running all heavy appliances simultaneously — stagger usage to reduce peak demand and prolong inverter life.`,
    })
  }

  return insights
}
