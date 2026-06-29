import type { CalcResult } from '@/types'
import { fmt } from '@/lib/utils'

interface PlaceholderPanelProps {
  calc: CalcResult | null
}

export function PlaceholderPanel({ calc }: PlaceholderPanelProps) {
  return (
    <div className="bg-white rounded-2xl border-2 border-dashed border-neutral-200 p-10 text-center">
      <span className="text-[56px] block mb-4 drop-shadow-sm">☀️</span>
      <h3 className="text-xl font-black text-neutral-900 tracking-tight mb-2.5">
        Your Solar System Design
      </h3>
      <p className="text-sm text-neutral-500 leading-relaxed mb-6 max-w-xs mx-auto">
        Start by selecting your <strong>state and property type</strong>, then add your appliances.
        Your full recommendation will appear here instantly.
      </p>

      {/* Live preview */}
      {calc && (
        <div className="bg-gradient-to-br from-brand-green-pale to-[#EFF9F4] border border-brand-green-mid rounded-2xl p-5 mb-6">
          <div className="text-[11px] font-bold text-brand-green uppercase tracking-[0.06em] mb-3">
            Live Preview — enter details to unlock full report
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Peak Load', val: `${(calc.totalWatts / 1000).toFixed(1)} kW` },
              { label: 'Daily Energy', val: `${calc.dailyKWh.toFixed(1)} kWh` },
              { label: 'Inverter', val: `${calc.recKVA} kVA` },
            ].map(({ label, val }) => (
              <div key={label}>
                <div className="text-2xl font-black text-brand-green tracking-tight">{val}</div>
                <div className="text-[11px] text-neutral-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* What you'll get */}
      <div className="bg-neutral-50 rounded-2xl p-5 mb-6 text-left">
        <div className="text-[11px] font-bold text-neutral-500 uppercase tracking-[0.06em] mb-3">
          What you&rsquo;ll see here
        </div>
        <div className="flex flex-col gap-2.5">
          {[
            'Inverter kVA, battery kWh & panel count (auto-calculated)',
            'Full cost breakdown with installation included',
            'Battery runtime at full load vs average usage',
            'Monthly savings vs. NEPA + generator spend',
            'Flexible financing from 3–24 months',
            'AI energy insights & optimisation tips',
          ].map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
              <span className="text-brand-green font-black flex-shrink-0 mt-0.5">✓</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
