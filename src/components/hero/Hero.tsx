'use client'

interface HeroProps {
  onStartAudit: () => void
}

const SAMPLE_CARDS = [
  { icon: '⚡', iconBg: 'bg-brand-green/30 border border-brand-green/40', label: 'Inverter', val: '5 kVA Hybrid', sub: 'Handles 3.8kW peak load + 20% headroom' },
  { icon: '🔋', iconBg: 'bg-brand-yellow/20 border border-brand-yellow/30', label: 'Battery Bank', val: '10 kWh Lithium', sub: '12h backup · DoD 85% · 10+ year lifespan' },
  { icon: '☀️', iconBg: 'bg-blue-500/20 border border-blue-400/30', label: 'Solar Panels', val: '8 × 550W', sub: '~15.1 kWh daily · Lagos 5h peak sun' },
]

export function Hero({ onStartAudit }: HeroProps) {
  return (
    <section className="relative bg-[image:var(--tw-gradient)] bg-hero-gradient overflow-hidden">
      {/* Radial yellow accent */}
      <div className="pointer-events-none absolute -top-24 -right-16 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(245,166,35,0.09)_0%,transparent_65%)]" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pt-16 md:pt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-center">

        {/* ── Left ── */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/7 border border-white/11 rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse-dot" />
            <span className="text-xs font-semibold text-white/70 tracking-wide">🇳🇬 Nigeria's most accurate solar sizing tool</span>
          </div>

          <h1 className="text-4xl md:text-[44px] font-black text-white tracking-[-0.04em] leading-[1.06] mb-4">
            Know exactly what solar<br />
            system <span className="text-brand-yellow">you need</span>—<br />
            before you spend a naira
          </h1>

          <p className="text-base md:text-lg text-white/60 leading-relaxed mb-7 max-w-[480px]">
            No engineering knowledge needed. Tell us what appliances you run and we'll instantly
            calculate the right inverter, battery, and panels — with a real cost estimate and
            financing options.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={onStartAudit}
              className="px-8 py-3.5 bg-brand-yellow text-neutral-900 rounded-xl font-bold text-[15px] tracking-tight shadow-yellow-glow hover:bg-amber-400 hover:-translate-y-0.5 transition-all duration-200 text-center"
            >
              ⚡ Start My Free Audit
            </button>
            <button className="px-7 py-3.5 bg-white/7 border border-white/15 text-white/85 rounded-xl font-bold text-[15px] hover:bg-white/13 hover:border-white/25 transition-all duration-200">
              📞 Talk to an Expert
            </button>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 mb-10">
            {['✅ Free — no credit card', '🔒 Your data is private', '⭐ 500+ installations', '🌍 All 36 states'].map((t) => (
              <span key={t} className="text-xs text-white/45 font-medium">{t}</span>
            ))}
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-0 pt-7 border-t border-white/7">
            {[
              { val: '500+', lbl: 'Installations done' },
              { val: '36', lbl: 'States covered' },
              { val: '₦2.1B+', lbl: 'Customer savings' },
              { val: '25yr', lbl: 'Panel warranty' },
            ].map((s, i, arr) => (
              <div key={s.lbl} className={`pr-6 mr-6 ${i < arr.length - 1 ? 'border-r border-white/7' : ''}`}>
                <span className="block text-2xl font-black text-white tracking-tight leading-none">{s.val}</span>
                <span className="block text-[11px] text-white/38 font-medium mt-1">{s.lbl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: sample result cards ── */}
        <div className="hidden lg:block pb-0">
          <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.09em] mb-3">
            📋 Sample result — 3-bedroom home, Lagos
          </p>

          <div className="flex flex-col gap-2.5">
            {SAMPLE_CARDS.map((card) => (
              <div
                key={card.label}
                className="flex items-center gap-3.5 bg-white/[0.055] border border-white/8 rounded-2xl px-4 py-4 backdrop-blur-sm hover:bg-white/[0.09] hover:-translate-x-1 transition-all duration-250"
              >
                <div className={`w-11 h-11 rounded-xl grid place-items-center text-xl flex-shrink-0 ${card.iconBg}`}>
                  {card.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-semibold text-white/35 uppercase tracking-[0.05em] mb-1">{card.label}</div>
                  <div className="text-lg font-black text-white tracking-tight leading-tight">{card.val}</div>
                  <div className="text-[11px] text-white/38 mt-0.5">{card.sub}</div>
                </div>
                <div className="bg-[#4ADE80]/12 border border-[#4ADE80]/25 rounded-lg px-2.5 py-1 text-[10px] font-bold text-[#4ADE80] flex-shrink-0">
                  Auto-sized
                </div>
              </div>
            ))}

            {/* Summary strip */}
            <div className="flex items-center justify-between bg-white/[0.055] border border-white/8 rounded-2xl px-5 py-4 mt-0.5">
              <div>
                <div className="text-[10px] font-bold text-white/35 uppercase tracking-[0.05em] mb-1">Total Estimate</div>
                <div className="text-[22px] font-black text-white tracking-tight">₦2.85M</div>
                <div className="text-[11px] text-white/30 mt-0.5">or from ₦68k/month financing</div>
              </div>
              <div className="w-px h-11 bg-white/8 mx-2" />
              <div className="text-right">
                <div className="text-[10px] font-bold text-white/35 uppercase tracking-[0.05em] mb-1">Monthly Savings</div>
                <div className="text-[22px] font-black text-[#4ADE80] tracking-tight">₦85,000</div>
                <div className="text-[11px] text-white/30 mt-0.5">vs. NEPA + generator</div>
              </div>
            </div>

            <p className="text-[11px] text-white/20 text-center pb-8">
              Your result will be calculated from your own appliances and location
            </p>
          </div>
        </div>
      </div>

      {/* Steps strip */}
      <div className="bg-neutral-950/60 border-t border-white/5 mt-0">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { n: 1, title: 'Your situation', sub: 'State, property & power supply' },
              { n: 2, title: 'Your appliances', sub: 'What you run & for how long' },
              { n: 3, title: 'System preference', sub: 'Hybrid, off-grid, or on-grid' },
              { n: 4, title: 'Your recommendation', sub: 'Specs, costs & financing' },
            ].map((step, i) => (
              <div
                key={step.n}
                className={`flex items-center gap-3 py-4 px-4 ${i < 3 ? 'border-r border-white/5' : ''}`}
              >
                <div className="w-7 h-7 rounded-full bg-white/7 border border-white/10 text-white/50 text-[13px] font-bold grid place-items-center flex-shrink-0">
                  {step.n}
                </div>
                <div>
                  <div className="text-sm font-bold text-white/65">{step.title}</div>
                  <div className="text-[11px] text-white/28 mt-0.5 hidden md:block">{step.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
