'use client'

import type { AuditConfig, SystemType, BatteryType, PowerSituation } from '@/types'
import { NIGERIAN_STATES, PROPERTY_TYPES, getPSH } from '@/data/nigeria'
import { Card, CardHeader, CardBody, FormGroup, Input, Select, Pill, Button } from '@/components/ui'
import { cn } from '@/lib/utils'

interface AuditFormProps {
  config: AuditConfig
  onSetState: (v: string) => void
  onSetPropertyType: (v: string) => void
  onSetPowerSituation: (v: PowerSituation) => void
  onSetGridHours: (v: number) => void
  onSetBill: (v: number) => void
  onSetFuel: (v: number) => void
  onSetSystemType: (v: SystemType) => void
  onSetBatteryType: (v: BatteryType) => void
}

const GRID_HOUR_OPTIONS = [
  { label: 'None / Off-grid', val: 0 },
  { label: '~2 hrs', val: 2 },
  { label: '~4 hrs', val: 4 },
  { label: '~6 hrs', val: 6 },
  { label: '~12 hrs', val: 12 },
  { label: '~20 hrs', val: 20 },
]

const SYSTEM_TYPE_OPTIONS: { id: SystemType; icon: string; desc: string; detail: string }[] = [
  {
    id: 'Hybrid', icon: '☀️', desc: 'Solar + battery + grid',
    detail: 'Runs on solar during the day, battery at night, grid as backup. Best for Nigerian conditions.',
  },
  {
    id: 'Off-grid', icon: '🏕️', desc: 'Fully independent',
    detail: 'No grid connection at all. Ideal for remote areas or locations with zero grid supply.',
  },
  {
    id: 'On-grid', icon: '🏙️', desc: 'Grid-tied, no battery',
    detail: 'Feeds excess solar power back to grid. No battery costs, but no backup when grid fails.',
  },
]

const BATTERY_TYPE_OPTIONS: { id: BatteryType; dod: string; rec?: boolean; detail: string }[] = [
  {
    id: 'Lithium', dod: 'DoD 80–90%', rec: true,
    detail: 'Longest lifespan (10+ yrs), fastest charging, lightest. Higher upfront cost, better long-term value.',
  },
  {
    id: 'GEL', dod: 'DoD 50%',
    detail: 'Maintenance-free, reliable in heat. 3–5 year lifespan. Budget option for smaller systems.',
  },
  {
    id: 'Tubular', dod: 'DoD 50%',
    detail: 'Cost-effective for large capacity. Requires maintenance & ventilation. 5–8 year lifespan.',
  },
]

export function AuditForm({
  config,
  onSetState, onSetPropertyType, onSetPowerSituation, onSetGridHours,
  onSetBill, onSetFuel, onSetSystemType, onSetBatteryType,
}: AuditFormProps) {
  const psh = config.state ? getPSH(config.state) : null

  return (
    <div className="flex flex-col gap-4">

      {/* ── Location & Property ── */}
      <Card noPad>
        <CardHeader
          icon="📍"
          title="Location & Property"
          subtitle="Determines your peak sun hours and system sizing"
        />
        <CardBody>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <FormGroup
              label="Your State"
              hint={psh ? `☀️ ${psh} peak sun hours/day in ${config.state}` : undefined}
            >
              <Select
                value={config.state}
                onChange={(e) => onSetState(e.target.value)}
                options={NIGERIAN_STATES}
                placeholder="Select your state…"
              />
            </FormGroup>

            <FormGroup label="Property Type">
              <Select
                value={config.propertyType}
                onChange={(e) => onSetPropertyType(e.target.value)}
                options={PROPERTY_TYPES}
                placeholder="Home, Office, Church…"
              />
            </FormGroup>
          </div>

          <FormGroup label="Current Power Situation">
            <div className="flex flex-wrap gap-2">
              {(['Grid Power', 'Generator', 'Off-grid', 'Mixed (Grid + Gen)'] as PowerSituation[]).map((opt) => (
                <Pill key={opt} active={config.powerSituation === opt} onClick={() => onSetPowerSituation(opt)}>
                  {opt}
                </Pill>
              ))}
            </div>
          </FormGroup>
        </CardBody>
      </Card>

      {/* ── Monthly Spend ── */}
      <Card noPad>
        <CardHeader
          icon="💰"
          title="Monthly Energy Spend"
          subtitle="Your grid hours below affect battery sizing even if you leave bills at zero"
          action={<span className="text-[11px] text-neutral-400 font-semibold">Optional</span>}
        />
        <CardBody>
          {/* Not metered tip */}
          <div className="bg-brand-green-pale border border-brand-green-mid rounded-xl px-4 py-3 mb-4 flex gap-2.5 items-start">
            <span className="text-base flex-shrink-0">💡</span>
            <p className="text-xs text-neutral-700 leading-relaxed">
              <strong>Not on a meter?</strong> Enter an estimated monthly spend or leave at zero.
              Your grid hours below still give us accurate battery sizing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <FormGroup label="Monthly Electricity Bill">
              <Input
                prefix="₦"
                type="number"
                value={config.monthlyBill || ''}
                onChange={(e) => onSetBill(parseFloat(e.target.value) || 0)}
                placeholder="Estimated is fine"
              />
              <p className="text-[11px] text-neutral-400">Metered, flat-rate, or rough estimate</p>
            </FormGroup>

            <FormGroup label="Generator Fuel / Month">
              <Input
                prefix="₦"
                type="number"
                value={config.generatorFuel || ''}
                onChange={(e) => onSetFuel(parseFloat(e.target.value) || 0)}
                placeholder="e.g. 60,000"
              />
            </FormGroup>
          </div>

          <FormGroup label="How many hours of electricity do you get per day?">
            <p className="text-[11px] text-neutral-400 mb-2">
              Less grid = more battery backup needed. This directly affects battery size.
            </p>
            <div className="flex flex-wrap gap-2">
              {GRID_HOUR_OPTIONS.map(({ label, val }) => (
                <Pill
                  key={val}
                  active={config.gridHoursPerDay === val}
                  onClick={() => onSetGridHours(val)}
                >
                  {label}
                </Pill>
              ))}
            </div>
          </FormGroup>
        </CardBody>
      </Card>

      {/* ── System Configuration ── */}
      <Card noPad>
        <CardHeader
          icon="⚙️"
          title="System Configuration"
          subtitle="Tell us your preference — we calculate the exact specs"
        />
        <CardBody>
          {/* System type */}
          <FormGroup label="System Type" className="mb-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-2">
              {SYSTEM_TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => onSetSystemType(opt.id)}
                  className={cn(
                    'rounded-2xl border-2 p-4 text-left transition-all duration-150 hover:-translate-y-0.5',
                    config.systemType === opt.id
                      ? 'border-brand-green bg-brand-green-pale shadow-[0_0_0_3px_rgba(26,122,74,.12)]'
                      : 'border-neutral-200 bg-white hover:border-brand-green-mid hover:bg-brand-green-pale/50 hover:shadow-sm'
                  )}
                >
                  <span className="text-2xl block mb-2.5">{opt.icon}</span>
                  <div className={cn('text-[13px] font-bold mb-1', config.systemType === opt.id ? 'text-brand-green' : 'text-neutral-900')}>
                    {opt.id}
                  </div>
                  <div className="text-[11px] text-neutral-500 mb-2">{opt.desc}</div>
                  <div className="text-[11px] text-neutral-400 leading-relaxed border-t border-neutral-100 pt-2">
                    {opt.detail}
                  </div>
                </button>
              ))}
            </div>
          </FormGroup>

          {/* Battery type */}
          <FormGroup label="Battery Chemistry">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-2">
              {BATTERY_TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => onSetBatteryType(opt.id)}
                  className={cn(
                    'relative rounded-2xl border-2 p-4 text-left transition-all duration-150 hover:-translate-y-0.5',
                    config.batteryType === opt.id
                      ? 'border-brand-green bg-brand-green-pale shadow-[0_0_0_3px_rgba(26,122,74,.12)]'
                      : 'border-neutral-200 bg-white hover:border-brand-green-mid hover:bg-brand-green-pale/50 hover:shadow-sm'
                  )}
                >
                  {opt.rec && (
                    <span className="absolute top-2.5 right-2.5 bg-brand-yellow text-neutral-900 text-[9px] font-bold px-2 py-0.5 rounded-md">
                      ★ Recommended
                    </span>
                  )}
                  <div className={cn('text-[13px] font-bold mb-1 mt-1', config.batteryType === opt.id ? 'text-brand-green' : 'text-neutral-900')}>
                    {opt.id}
                  </div>
                  <div className="text-[11px] text-neutral-500 mb-2">{opt.dod}</div>
                  <div className="text-[11px] text-neutral-400 leading-relaxed border-t border-neutral-100 pt-2">
                    {opt.detail}
                  </div>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-neutral-400 mt-2">
              Panel wattage is auto-selected based on your load — no manual selection needed.
            </p>
          </FormGroup>
        </CardBody>
      </Card>
    </div>
  )
}
