'use client'

import { useState, useMemo } from 'react'
import type { ApplianceRow } from '@/types'
import { APPLIANCES, APPLIANCE_CATEGORIES, PROPERTY_PRESETS } from '@/data/appliances'
import { cn, fmt } from '@/lib/utils'

interface ApplianceBuilderProps {
  rows: ApplianceRow[]
  addedIds: Set<string>
  totalWatts: number
  dailyKWh: number
  propertyType: string
  onToggle: (id: string) => void
  onUpdateQty: (rid: string, delta: number) => void
  onUpdateHours: (rid: string, hours: number) => void
  onRemove: (rid: string) => void
  onAddCustom: (name: string, watts: number, hours: number) => boolean
  onApplyPreset: (prop: string) => void
  generalWatts: number
  generalHours: number
  onSetGeneralWatts: (v: number) => void
  onSetGeneralHours: (v: number) => void
}

export function ApplianceBuilder({
  rows, addedIds, totalWatts, dailyKWh, propertyType,
  onToggle, onUpdateQty, onUpdateHours, onRemove, onAddCustom, onApplyPreset,
  generalWatts, generalHours, onSetGeneralWatts, onSetGeneralHours,
}: ApplianceBuilderProps) {
  const [search, setSearch] = useState('')
  const [activeCat, setActiveCat] = useState<string>('All')
  const [custName, setCustName] = useState('')
  const [custWatts, setCustWatts] = useState('')
  const [custHours, setCustHours] = useState('')

  const filtered = useMemo(() => {
    let list = APPLIANCES
    if (activeCat !== 'All') list = list.filter((a) => a.category === activeCat)
    if (search.trim()) list = list.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()))
    return list
  }, [activeCat, search])

  const handleAddCustom = () => {
    const ok = onAddCustom(custName, parseFloat(custWatts) || 0, parseFloat(custHours) || 1)
    if (ok) { setCustName(''); setCustWatts(''); setCustHours('') }
    else alert('Please enter appliance name and wattage.')
  }

  const hasPreset = !!(propertyType && PROPERTY_PRESETS[propertyType])

  return (
    <div>
      {/* Section header */}
      <div className="flex items-center justify-between gap-2 px-5 py-4 border-b border-neutral-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-brand-green-pale grid place-items-center text-lg flex-shrink-0">🔌</div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-neutral-900">Appliances</span>
              {rows.length > 0 && (
                <span className="bg-brand-green text-white text-[11px] font-bold px-2 py-0.5 rounded-full">{rows.length}</span>
              )}
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">Search, select, or add your own</p>
          </div>
        </div>
        {hasPreset && rows.length === 0 && (
          <button onClick={() => onApplyPreset(propertyType)}
            className="text-xs font-bold text-brand-green bg-brand-green-pale border border-brand-green-mid rounded-lg px-3 py-1.5 hover:bg-brand-green/10 transition-colors whitespace-nowrap">
            ✨ Load {propertyType} defaults
          </button>
        )}
      </div>

      {/* Added appliances */}
      {rows.length > 0 && (
        <div className="border-b border-neutral-200">
          {/* Totals bar */}
          <div className="flex items-center gap-6 px-5 py-3 bg-neutral-900">
            <div>
              <div className="text-[10px] text-white/40 uppercase tracking-[0.05em] mb-0.5">Connected Load</div>
              <div className="text-[17px] font-black text-white">{fmt(totalWatts)} W</div>
            </div>
            <div className="w-px h-7 bg-white/10" />
            <div>
              <div className="text-[10px] text-white/40 uppercase tracking-[0.05em] mb-0.5">Daily Consumption</div>
              <div className="text-[17px] font-black text-white">{dailyKWh.toFixed(2)} kWh</div>
            </div>
            <div className="ml-auto text-[11px] text-white/30">
              {rows.length} appliance{rows.length !== 1 ? 's' : ''}
            </div>
          </div>

          {/* Rows */}
          {rows.map((r, i) => {
            const wh = r.watts * r.qty * r.hours
            const heavy = wh > 3000
            return (
              <div key={r.rid} className={cn(
                'grid items-center gap-2.5 px-5 py-3 border-b border-neutral-100 last:border-0',
                'grid-cols-[24px_1fr_88px_96px_26px]',
                heavy ? 'bg-amber-50' : 'bg-white hover:bg-neutral-50',
                r.isCustom && 'bg-brand-green-pale/50',
                'transition-colors'
              )}>
                <span className="text-lg leading-none">{r.icon}</span>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-neutral-900 truncate">
                    {r.name}
                    {r.isCustom && <span className="ml-1.5 text-[10px] bg-brand-green-pale text-brand-green px-1.5 py-0.5 rounded font-bold">Custom</span>}
                  </div>
                  <div className={cn('text-[11px] mt-0.5', heavy ? 'text-amber-600' : 'text-neutral-400')}>
                    {r.watts}W · {wh >= 1000 ? `${(wh / 1000).toFixed(2)}kWh` : `${fmt(wh)}Wh`}/day
                    {heavy && ' ⚠️ High load'}
                  </div>
                </div>
                {/* Qty */}
                <div className="flex items-center gap-1.5">
                  <button onClick={() => onUpdateQty(r.rid, -1)} disabled={r.qty <= 1}
                    className="w-[26px] h-[26px] rounded-lg border border-neutral-200 bg-white text-[15px] font-bold text-neutral-600 flex items-center justify-center hover:border-brand-green hover:text-brand-green disabled:opacity-30 disabled:cursor-not-allowed transition-colors">−</button>
                  <span className="text-sm font-black text-neutral-900 min-w-[18px] text-center">{r.qty}</span>
                  <button onClick={() => onUpdateQty(r.rid, 1)}
                    className="w-[26px] h-[26px] rounded-lg border border-brand-green-mid bg-brand-green-pale text-[15px] font-bold text-brand-green flex items-center justify-center hover:bg-brand-green/10 transition-colors">+</button>
                </div>
                {/* Hours */}
                <div className="flex items-center gap-1">
                  <input type="number" value={r.hours} min="0.25" max="24" step="0.25"
                    onChange={(e) => onUpdateHours(r.rid, parseFloat(e.target.value) || 0.25)}
                    className="w-12 text-center text-[13px] font-bold text-neutral-900 border border-neutral-200 rounded-lg px-1.5 py-1.5 outline-none focus:border-brand-green transition-colors" />
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase">h/d</span>
                </div>
                {/* Remove */}
                <button onClick={() => onRemove(r.rid)}
                  className="w-[26px] h-[26px] rounded-lg border border-red-200 bg-red-50 text-red-400 text-[13px] flex items-center justify-center hover:bg-red-100 hover:text-red-500 transition-colors">✕</button>
              </div>
            )
          })}
        </div>
      )}

      {/* Search + filter */}
      <div className="px-4 pt-3.5 pb-3 border-b border-neutral-100 bg-white">
        <div className="relative mb-2.5">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-neutral-400 pointer-events-none">🔍</span>
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search appliances… TV, AC, monitor, clipper…"
            className="w-full pl-8 pr-8 py-2 rounded-xl border border-neutral-200 bg-neutral-50 text-[13px] outline-none focus:border-brand-green focus:bg-white focus:ring-2 focus:ring-brand-green/10 transition-all" />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 text-lg leading-none">×</button>
          )}
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
          {['All', ...APPLIANCE_CATEGORIES].map((cat) => (
            <button key={cat} onClick={() => setActiveCat(cat)}
              className={cn(
                'flex-shrink-0 text-[11px] font-semibold px-3 py-1 rounded-full border transition-all',
                activeCat === cat
                  ? 'border-brand-green bg-brand-green text-white'
                  : 'border-neutral-200 bg-white text-neutral-500 hover:border-brand-green-mid'
              )}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Master list */}
      <div className="max-h-[280px] overflow-y-auto bg-white">
        {filtered.length === 0 ? (
          <div className="text-center py-7 text-sm text-neutral-400">No results for &ldquo;{search}&rdquo;</div>
        ) : filtered.map((a, i) => {
          const added = addedIds.has(a.id)
          return (
            <div key={a.id} className={cn(
              'flex items-center gap-3 px-5 py-2.5 border-b border-neutral-100 last:border-0 transition-colors',
              added ? 'bg-brand-green-pale' : 'bg-white hover:bg-neutral-50'
            )}>
              <span className="text-[18px] flex-shrink-0">{a.icon}</span>
              <div className="flex-1 min-w-0">
                <div className={cn('text-[13px] truncate', added ? 'font-bold text-brand-green' : 'font-medium text-neutral-800')}>
                  {added && '✓ '}{a.name}
                </div>
                <div className="text-[11px] text-neutral-400">{a.watts}W · typical {a.defaultHours}h/day</div>
              </div>
              <span className="text-[11px] text-neutral-400 w-14 text-right flex-shrink-0">{a.watts}W</span>
              <button onClick={() => onToggle(a.id)}
                className={cn(
                  'text-xs font-bold px-3 py-1.5 rounded-full border transition-all flex-shrink-0',
                  added
                    ? 'border-brand-green bg-brand-green text-white'
                    : 'border-neutral-200 bg-white text-neutral-600 hover:border-brand-green hover:text-brand-green'
                )}>
                {added ? 'Added' : '+ Add'}
              </button>
            </div>
          )
        })}
      </div>

      {/* Custom appliance entry */}
      <div className="bg-brand-green-pale/60 border-t border-brand-green-mid/40 px-5 py-4">
        <div className="text-xs font-bold text-brand-green mb-2.5">➕ Add a custom appliance not in the list</div>
        <div className="grid grid-cols-[1fr_80px_80px_auto] gap-2 items-end">
          <input value={custName} onChange={(e) => setCustName(e.target.value)}
            placeholder="Appliance name e.g. Monitor, Server…"
            className="px-3 py-2 rounded-xl border border-brand-green-mid bg-white text-[13px] outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/10" />
          <input type="number" value={custWatts} onChange={(e) => setCustWatts(e.target.value)}
            placeholder="Watts" min="1"
            className="px-2.5 py-2 rounded-xl border border-brand-green-mid bg-white text-[13px] text-center outline-none focus:border-brand-green" />
          <input type="number" value={custHours} onChange={(e) => setCustHours(e.target.value)}
            placeholder="Hrs/day" min="0.25" max="24" step="0.25"
            className="px-2.5 py-2 rounded-xl border border-brand-green-mid bg-white text-[13px] text-center outline-none focus:border-brand-green" />
          <button onClick={handleAddCustom}
            className="px-4 py-2 bg-brand-green text-white text-[13px] font-bold rounded-xl hover:bg-brand-green-light transition-colors whitespace-nowrap">
            Add
          </button>
        </div>
      </div>

      {/* General / misc load */}
      <div className="bg-white border-t border-neutral-100 px-5 py-4">
        <div className="text-xs font-bold text-neutral-500 mb-1">🔧 General / Miscellaneous Load</div>
        <p className="text-[11px] text-neutral-400 leading-relaxed mb-3">
          A catch-all buffer for visitors, temporary equipment, or anything not listed above.
        </p>
        <div className="grid grid-cols-[1fr_100px_100px] gap-2 items-center">
          <div className="text-sm font-semibold text-neutral-700">General / Misc. Load</div>
          <div>
            <input type="number" value={generalWatts || ''} onChange={(e) => onSetGeneralWatts(parseFloat(e.target.value) || 0)}
              placeholder="Watts" min="0"
              className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-[13px] text-center outline-none focus:border-brand-green transition-colors" />
            <div className="text-[10px] text-neutral-400 text-center mt-0.5">Watts</div>
          </div>
          <div>
            <input type="number" value={generalHours || ''} onChange={(e) => onSetGeneralHours(parseFloat(e.target.value) || 0)}
              placeholder="Hrs" min="0" max="24" step="0.5"
              className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-[13px] text-center outline-none focus:border-brand-green transition-colors" />
            <div className="text-[10px] text-neutral-400 text-center mt-0.5">Hrs / day</div>
          </div>
        </div>
      </div>
    </div>
  )
}
