'use client'

import { useState, useEffect, useRef } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import type { CalcResult, ApplianceRow, AuditConfig, UserLead } from '@/types'
import { buildInsights, calculateMonthlyPayment } from '@/lib/engine'
import { fmtNaira, fmt, cn } from '@/lib/utils'
import { Card, CardHeader, CardBody, Badge } from '@/components/ui'

// ─── Sub-components ───────────────────────────────────────────────────────────

function SysRecRow({ icon, label, val, sub, badge }: {
  icon: string; label: string; val: string; sub: string; badge: string
}) {
  return (
    <div className="flex items-center gap-4 bg-white/5 border border-white/6 rounded-2xl px-4 py-4 mb-2.5 last:mb-0 hover:bg-white/[0.09] hover:-translate-x-0.5 transition-all duration-200">
      <span className="text-2xl flex-shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-semibold text-white/35 uppercase tracking-[0.06em] mb-1">{label}</div>
        <div className="text-[17px] font-black text-white tracking-tight leading-tight">{val}</div>
        <div className="text-[11px] text-white/35 mt-1">{sub}</div>
      </div>
      <div className="bg-[#4ADE80]/12 border border-[#4ADE80]/25 rounded-lg px-2.5 py-1 text-[10px] font-bold text-[#4ADE80] flex-shrink-0">
        {badge}
      </div>
    </div>
  )
}

function AIInsights({ rows, calc }: { rows: ApplianceRow[]; calc: CalcResult }) {
  const insights = buildInsights(rows, calc)
  const [revealed, setRevealed] = useState(0)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setRevealed(0)
    let i = 0
    const tick = () => {
      if (i < insights.length) {
        i++
        setRevealed(i)
        timerRef.current = setTimeout(tick, 750)
      }
    }
    timerRef.current = setTimeout(tick, 500)
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [insights.length])

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 grid place-items-center text-[18px] flex-shrink-0 shadow-md">🤖</div>
        <div>
          <div className="text-sm font-bold text-neutral-900">AI Energy Analysis</div>
          <div className="text-xs text-neutral-400">Analysing your appliance profile…</div>
        </div>
        {revealed < insights.length && (
          <div className="ml-auto flex gap-1 items-center">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-brand-green animate-dot-blink" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        {revealed === 0 && (
          <div className="text-center py-4 text-xs text-neutral-400">Running analysis…</div>
        )}
        {insights.slice(0, revealed).map((ins, i) => (
          <div
            key={i}
            className="flex gap-3 p-3.5 rounded-xl border animate-fade-up"
            style={{ border: `1px solid ${ins.color}25`, background: `${ins.color}06`, animationDelay: `${i * 0.05}s` }}
          >
            <span className="text-xl flex-shrink-0 mt-0.5">{ins.icon}</span>
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.07em] px-2 py-0.5 rounded-lg mb-1.5"
                style={{ color: ins.color, background: `${ins.color}18` }}>
                {ins.tag}
              </span>
              <p className="text-xs text-neutral-600 leading-relaxed m-0">{ins.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function FinancingPanel({ totalCost }: { totalCost: number }) {
  const [downPct, setDownPct] = useState(25)
  const [months, setMonths] = useState(12)
  const down = totalCost * (downPct / 100)
  const balance = totalCost - down
  const monthly = calculateMonthlyPayment(balance, months)

  return (
    <div className="bg-[image:var(--tw-bg)] rounded-2xl p-6" style={{ background: 'linear-gradient(160deg,#091A0F,#0D2B1A)' }}>
      <h3 className="text-[17px] font-black text-white mb-1">Solar Financing</h3>
      <p className="text-[13px] text-white/45 mb-5">Own your system today — spread the cost over time.</p>

      <div className="mb-5">
        <div className="text-[11px] font-bold text-white/45 uppercase tracking-[0.06em] mb-2">
          Down payment · <span className="text-brand-yellow">{downPct}% ({fmtNaira(down)})</span>
        </div>
        <input type="range" min="25" max="100" step="5" value={downPct}
          onChange={(e) => setDownPct(Number(e.target.value))}
          className="w-full" style={{ accentColor: '#F5A623' }} />
        <div className="flex justify-between text-[10px] text-white/20 mt-1">
          <span>25% min</span><span>100% full payment</span>
        </div>
      </div>

      <div className="text-[11px] font-bold text-white/45 uppercase tracking-[0.06em] mb-2">Financing Period</div>
      <div className="flex flex-wrap gap-2 mb-5">
        {[3, 6, 9, 12, 18, 24].map((m) => (
          <button key={m} onClick={() => setMonths(m)}
            className={cn(
              'px-3.5 py-1.5 rounded-full text-[13px] font-semibold border transition-all duration-150',
              months === m
                ? 'border-brand-yellow bg-brand-yellow text-neutral-900'
                : 'border-white/15 bg-transparent text-white/55 hover:border-white/30'
            )}>
            {m} months
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5 mb-4">
        {[
          { label: 'Down Payment', val: fmtNaira(down), large: false },
          { label: 'Financed Balance', val: fmtNaira(balance), large: false },
          { label: 'Est. Monthly', val: fmtNaira(monthly), large: true },
        ].map(({ label, val, large }) => (
          <div key={label} className="bg-white/7 rounded-xl p-3">
            <div className="text-[10px] text-white/38 font-semibold uppercase tracking-[0.04em] mb-1">{label}</div>
            <div className={cn('font-black text-white', large ? 'text-xl text-brand-yellow' : 'text-sm')}>{val}</div>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-white/25 mb-3 leading-relaxed">
        Monthly estimates are indicative and subject to final credit assessment and financing terms agreed with Forra Energy.
      </p>
      <button className="w-full py-3 bg-brand-yellow text-neutral-900 font-bold text-sm rounded-xl hover:bg-amber-400 hover:-translate-y-0.5 transition-all duration-150">
        Check Financing Eligibility →
      </button>
    </div>
  )
}

// ─── Main Results Panel ───────────────────────────────────────────────────────

const PIE_COLORS = ['#1A7A4A', '#22A05B', '#F5A623', '#3B82F6', '#8B5CF6', '#EC4899']

const CUSTOM_TOOLTIP = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-neutral-200 rounded-xl px-3.5 py-2.5 text-xs shadow-md">
      <div className="font-bold text-neutral-900 mb-1">{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ color: p.color }}>{p.dataKey === 'save' ? 'Cumulative Savings' : 'System Cost'}: {fmtNaira(p.value)}</div>
      ))}
    </div>
  )
}

interface ResultsPanelProps {
  calc: CalcResult
  rows: ApplianceRow[]
  config: AuditConfig
  user: UserLead | null
}

export function ResultsPanel({ calc, rows, config, user }: ResultsPanelProps) {
  const roiData = [1, 2, 3, 5, 10, 15, 20, 25].map((yr) => ({
    yr: `${yr}y`,
    save: calc.monthlySavings * 12 * yr,
    cost: calc.totalCost,
  }))
  const maxY = Math.max(...roiData.map((d) => d.save), calc.totalCost)

  const pieData = rows
    .map((r) => ({ name: r.name, v: r.watts * r.qty * r.hours }))
    .sort((a, b) => b.v - a.v)
    .slice(0, 6)

  return (
    <div className="flex flex-col gap-5 pb-16">

      {/* ── System Recommendation ── */}
      <div className="rounded-2xl p-6" style={{ background: 'linear-gradient(160deg,#091A0F 0%,#0D2B1A 50%,#122615 100%)' }}>
        <div className="flex items-center gap-2 text-[10px] font-bold text-white/35 uppercase tracking-[0.1em] mb-5">
          <span>Recommended System · {calc.state || 'Nigeria'} · {config.systemType}</span>
          <div className="flex-1 h-px bg-white/6" />
        </div>
        <SysRecRow
          icon="⚡" label="Inverter"
          val={`${calc.recKVA} kVA ${config.systemType} Inverter`}
          sub={`${calc.recKW} kW output · Sized for ${fmt(calc.totalWatts)}W peak load · 20% headroom included`}
          badge="Inverter"
        />
        <SysRecRow
          icon="🔋" label="Battery Bank"
          val={`${calc.recBattKWh} kWh ${config.batteryType}`}
          sub={`${calc.backupHours}h backup (${calc.gridHoursPerDay}h grid) · DoD ${(calc.dod * 100).toFixed(0)}% · Inverter efficiency 90%`}
          badge="Battery"
        />
        <SysRecRow
          icon="☀️" label="Solar Panels"
          val={`${calc.numPanels} × ${calc.panelWatts}W Monocrystalline`}
          sub={`${calc.panelWatts}W auto-selected · ~${(calc.dailyProduction / 1000).toFixed(1)} kWh/day · ${calc.psh}h peak sun in ${calc.state || 'your area'}`}
          badge="Panels"
        />
      </div>

      {/* ── Energy Summary ── */}
      <Card noPad>
        <CardHeader icon="⚡" title="Energy Summary" />
        <CardBody>
          {/* 3 big numbers */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: 'Connected Load', val: `${(calc.totalWatts / 1000).toFixed(2)} kW`, accent: false },
              { label: 'Daily Consumption', val: `${calc.dailyKWh.toFixed(2)} kWh`, accent: true },
              { label: 'Solar Production', val: `${(calc.dailyProduction / 1000).toFixed(2)} kWh`, accent: false },
            ].map(({ label, val, accent }) => (
              <div key={label} className={cn('rounded-xl p-4 text-center', accent ? 'bg-brand-green-pale border border-brand-green-mid' : 'bg-neutral-50')}>
                <div className={cn('text-[10px] font-semibold uppercase tracking-[0.05em] mb-1.5', accent ? 'text-brand-green' : 'text-neutral-400')}>{label}</div>
                <div className={cn('text-xl font-black tracking-tight', accent ? 'text-brand-green' : 'text-neutral-900')}>{val}</div>
              </div>
            ))}
          </div>

          {/* Runtime */}
          <div className="bg-gradient-to-r from-brand-green-pale to-[#EFF9F4] border border-brand-green-mid rounded-xl p-4 mb-4 flex items-center gap-4">
            <span className="text-2xl flex-shrink-0">⏱️</span>
            <div className="flex-1">
              <div className="text-xs font-bold text-brand-green uppercase tracking-[0.05em] mb-2">Battery Runtime</div>
              <div className="flex gap-6 flex-wrap">
                <div>
                  <span className="text-2xl font-black text-neutral-900 tracking-tight">{calc.fullLoadRuntime}</span>
                  <span className="text-sm font-semibold text-neutral-500 ml-1">hrs</span>
                  <div className="text-xs text-neutral-500 mt-0.5">All {fmt(calc.totalWatts)}W running at once</div>
                </div>
                <div className="w-px bg-brand-green-mid self-stretch" />
                <div>
                  <span className="text-2xl font-black text-brand-green tracking-tight">{calc.avgLoadRuntime}</span>
                  <span className="text-sm font-semibold text-brand-green-light ml-1">hrs</span>
                  <div className="text-xs text-neutral-500 mt-0.5">At typical average usage</div>
                </div>
              </div>
            </div>
            <div className="text-xs text-neutral-400 max-w-[140px] leading-relaxed">
              Battery: {calc.recBattKWh}kWh · DoD {(calc.dod * 100).toFixed(0)}% · {fmt(calc.battUsableWh)}Wh usable
            </div>
          </div>

          {/* Engineering grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              { label: 'Peak Sun Hours', val: `${calc.psh} hrs/day`, note: `For ${calc.state || 'your state'}` },
              { label: 'Panel Efficiency', val: '75% (0.75)', note: 'Industry standard' },
              { label: `Battery DoD (${config.batteryType})`, val: `${(calc.dod * 100).toFixed(0)}%`, note: 'Max safe discharge' },
              { label: 'Inverter Efficiency', val: '90% (0.90)', note: 'Typical hybrid' },
              { label: 'Roof Space Required', val: `~${Math.ceil(calc.numPanels * 2.5)} m²`, note: 'Standard panel size' },
              { label: 'Grid Supply', val: `${calc.gridHoursPerDay}h / day`, note: 'As entered above' },
            ].map((row) => (
              <div key={row.label} className="bg-neutral-50 rounded-xl p-3">
                <div className="text-[10px] text-neutral-400 font-semibold mb-1">{row.label}</div>
                <div className="text-sm font-black text-neutral-900">{row.val}</div>
                <div className="text-[10px] text-neutral-400 mt-0.5">{row.note}</div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* ── AI Insights ── */}
      <Card noPad>
        <CardHeader icon="🤖" title="AI Energy Analysis" />
        <CardBody>
          <AIInsights rows={rows} calc={calc} />
        </CardBody>
      </Card>

      {/* ── Energy Distribution Pie ── */}
      {pieData.length > 0 && (
        <Card noPad>
          <CardHeader title="Energy Distribution" />
          <CardBody>
            <div className="flex gap-4 items-center">
              <div className="flex-shrink-0">
                <ResponsiveContainer width={120} height={120}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={28} outerRadius={54} dataKey="v" paddingAngle={3}>
                      {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 flex flex-col gap-1.5">
                {pieData.map((d, i) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                    <span className="text-xs text-neutral-600 flex-1 truncate">{d.name}</span>
                    <span className="text-xs font-bold text-neutral-900">
                      {calc.dailyWh > 0 ? ((d.v / calc.dailyWh) * 100).toFixed(0) : 0}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardBody>
        </Card>
      )}

      {/* ── Estimated Investment ── */}
      <Card noPad>
        <CardHeader title="💰 Estimated Investment" />
        <CardBody>
          {/* Bold disclaimer */}
          <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-4 mb-5 flex gap-3 items-start">
            <span className="text-lg flex-shrink-0 mt-0.5">⚠️</span>
            <div>
              <div className="text-sm font-black text-amber-900 mb-1">Indicative Estimates Only — Not a Final Quote</div>
              <p className="text-xs text-amber-800 leading-relaxed">
                These figures are <strong>for planning purposes only</strong> and may be <strong>higher or lower</strong> depending on
                current market conditions, equipment import costs, exchange rate fluctuations, site complexity, roof type, and
                location. Solar equipment prices in Nigeria can change weekly.{' '}
                <strong>A verified itemised quotation</strong> will be provided after a Forra Energy site inspection.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 mb-4">
            {[
              { label: `${calc.recKVA}kVA ${config.systemType} Inverter`, val: calc.invCost },
              { label: `${calc.recBattKWh}kWh ${config.batteryType} Battery`, val: calc.battCost },
              { label: `${calc.numPanels} × ${calc.panelWatts}W Solar Panels`, val: calc.panelCost },
              { label: 'Cables, Breakers & Mounting', val: calc.accessories },
              { label: 'Installation & Commissioning', val: calc.installation },
            ].map((row) => (
              <div key={row.label} className="flex justify-between items-center px-3 py-2.5 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors">
                <span className="text-sm text-neutral-600">{row.label}</span>
                <span className="text-sm font-bold text-neutral-900">{fmtNaira(row.val)}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center px-5 py-4 bg-brand-green rounded-xl">
            <span className="text-sm font-bold text-white/80">Total Project Estimate</span>
            <span className="text-2xl font-black text-white tracking-tight">{fmtNaira(calc.totalCost)}</span>
          </div>
        </CardBody>
      </Card>

      {/* ── Savings & ROI ── */}
      {calc.monthlySavings > 0 ? (
        <Card noPad>
          <CardHeader title="📈 Savings & Return on Investment" />
          <CardBody>
            {/* BIG monthly savings hero number */}
            <div className="rounded-xl p-5 mb-4 flex items-center justify-between flex-wrap gap-4"
              style={{ background: 'linear-gradient(135deg,#0D2B1A,#1A4A2E)' }}>
              <div>
                <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.08em] mb-1.5">You save every month</div>
                <div className="text-[42px] font-black text-[#4ADE80] tracking-[-0.04em] leading-none">
                  {fmtNaira(calc.monthlySavings)}
                </div>
                <div className="text-xs text-white/40 mt-1.5">vs. your current NEPA + generator spend</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.08em] mb-1.5">Payback period</div>
                <div className="text-3xl font-black text-white tracking-tight">
                  {calc.paybackYears ? `${calc.paybackYears.toFixed(1)} yrs` : '—'}
                </div>
                <div className="text-xs text-white/40 mt-1">then pure savings forever</div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
              {[
                { label: 'Annual Savings', val: fmtNaira(calc.annualSavings) },
                { label: '5-Year Net', val: calc.net5Year > 0 ? fmtNaira(calc.net5Year) : '—' },
                { label: '10-Year Net', val: calc.net10Year > 0 ? fmtNaira(calc.net10Year) : '—' },
                { label: '25-Year Lifetime', val: calc.net25Year > 0 ? fmtNaira(calc.net25Year) : '—' },
              ].map(({ label, val }) => (
                <div key={label} className="bg-neutral-50 rounded-xl p-3">
                  <div className="text-[10px] text-neutral-400 font-semibold uppercase tracking-[0.04em] mb-1">{label}</div>
                  <div className="text-base font-black text-neutral-900">{val}</div>
                </div>
              ))}
            </div>

            <p className="text-xs text-neutral-400 font-medium mb-3">Cumulative savings vs. system cost over time</p>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={roiData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" />
                <XAxis dataKey="yr" tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                <YAxis tickFormatter={(v) => `₦${(v / 1e6).toFixed(0)}M`} tick={{ fontSize: 10, fill: '#9CA3AF' }} width={40} />
                <Tooltip content={<CUSTOM_TOOLTIP />} />
                <Area type="monotone" dataKey="save" name="save" stroke="#22A05B" fill="#E8F5EE" strokeWidth={2.5} />
                <Area type="monotone" dataKey="cost" name="cost" stroke="#F5A623" fill="#FEF5E4" strokeWidth={2} strokeDasharray="5 3" />
              </AreaChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      ) : (
        <Card noPad>
          <CardBody className="text-center py-8">
            <div className="text-3xl mb-3">📈</div>
            <div className="text-base font-bold text-neutral-900 mb-1.5">Unlock Savings Analysis</div>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Enter your monthly electricity bill and generator fuel cost above to see projected savings, payback period, and 10-year ROI.
            </p>
          </CardBody>
        </Card>
      )}

      {/* ── Financing ── */}
      <FinancingPanel totalCost={calc.totalCost} />

      {/* ── CTA ── */}
      <div className="bg-brand-green-pale border-2 border-brand-green-mid rounded-2xl p-6 text-center">
        <div className="w-14 h-14 rounded-full bg-brand-green-pale border-2 border-brand-green-mid grid place-items-center text-2xl mx-auto mb-3.5">☀️</div>
        <h3 className="text-lg font-black text-neutral-900 mb-1.5">Ready to go solar?</h3>
        <p className="text-sm text-neutral-600 leading-relaxed mb-5">
          Book a <strong>FREE site inspection</strong> and get a verified system design from our certified engineers.
          {user?.email && (
            <><br /><span className="text-xs text-neutral-400">Report will be sent to <strong>{user.email}</strong></span></>
          )}
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {[
            { label: '📋 Get My Quote', primary: true },
            { label: '🗓 Book Inspection', primary: false },
            { label: '💬 WhatsApp', primary: false },
            { label: '📞 Call Now', primary: false },
          ].map(({ label, primary }) => (
            <button key={label} className={cn(
              'px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-150',
              primary
                ? 'bg-brand-green text-white shadow-green-glow hover:bg-brand-green-light hover:-translate-y-0.5'
                : 'bg-white text-neutral-700 border border-neutral-200 hover:border-brand-green-mid hover:bg-brand-green-pale'
            )}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
