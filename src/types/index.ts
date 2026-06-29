// ─── Appliance Types ──────────────────────────────────────────────────────────

export type ApplianceCategory =
  | 'Lighting'
  | 'Fans'
  | 'Cooling'
  | 'Screen'
  | 'Work'
  | 'Kitchen'
  | 'Heavy'

export interface ApplianceDef {
  id: string
  name: string
  icon: string
  watts: number
  category: ApplianceCategory
  defaultHours: number
}

export interface ApplianceRow {
  rid: string        // unique row id (uuid)
  id: string         // appliance def id (or 'custom_xxx')
  name: string
  icon: string
  watts: number
  qty: number
  hours: number
  isCustom: boolean
}

// ─── System Config ────────────────────────────────────────────────────────────

export type SystemType = 'Hybrid' | 'Off-grid' | 'On-grid'
export type BatteryType = 'Lithium' | 'GEL' | 'Tubular'
export type PowerSituation = 'Grid Power' | 'Generator' | 'Off-grid' | 'Mixed' | ''

export interface AuditConfig {
  state: string
  propertyType: string
  powerSituation: PowerSituation
  monthlyBill: number
  generatorFuel: number
  gridHoursPerDay: number
  systemType: SystemType
  batteryType: BatteryType
}

// ─── Calculation Result ───────────────────────────────────────────────────────

export interface CalcResult {
  // Load
  totalWatts: number
  dailyWh: number
  dailyKWh: number
  // Inverter
  recKVA: number
  recKW: number
  invCost: number
  // Battery
  dod: number
  backupHours: number
  gridHoursPerDay: number
  battKWh: number
  recBattKWh: number
  battCost: number
  battUsableWh: number
  // Panels
  psh: number
  numPanels: number
  panelWatts: number
  dailyProduction: number
  panelCost: number
  // Runtime
  fullLoadRuntime: number   // hours at full simultaneous load
  avgLoadRuntime: number    // hours at average daily load
  // Costs
  accessories: number
  installation: number
  totalCost: number
  // Savings
  monthlySavings: number
  annualSavings: number
  paybackYears: number | null
  net5Year: number
  net10Year: number
  net25Year: number
  // Meta
  state: string
}

// ─── Financing ────────────────────────────────────────────────────────────────

export interface FinancingResult {
  downPayment: number
  balance: number
  monthlyPayment: number
  downPaymentPct: number
  months: number
}

// ─── Lead / User ──────────────────────────────────────────────────────────────

export interface UserLead {
  name: string
  email: string
  phone: string
}

// ─── AI Insight ───────────────────────────────────────────────────────────────

export interface Insight {
  icon: string
  tag: string
  color: string
  text: string
}
