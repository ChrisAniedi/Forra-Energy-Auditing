'use client'

const NAV_LINKS = ['Solar Audit', 'Financing', 'Commercial', 'FAQs']

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-neutral-200/60 shadow-[0_1px_0_rgba(0,0,0,.04),0_2px_16px_rgba(0,0,0,.04)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-[60px] flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <div className="w-[34px] h-[34px] rounded-[9px] bg-gradient-to-br from-brand-green to-brand-yellow grid place-items-center text-[17px] shadow-sm flex-shrink-0">
            ☀️
          </div>
          <span className="font-black text-[19px] text-neutral-900 tracking-[-0.02em]">
            Forra <span className="text-brand-green">Energy</span>
          </span>
          <span className="hidden sm:inline text-[11px] font-semibold text-neutral-400 bg-neutral-100 px-2.5 py-1 rounded-lg ml-1">
            Solar Audit
          </span>
        </button>

        {/* Nav links — desktop only */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a key={link} href="#" className="text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">
              {link}
            </a>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 bg-brand-green-pale border border-brand-green-mid rounded-full px-3 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green-light animate-pulse-dot" />
            <span className="text-xs font-semibold text-brand-green">Live Calculator</span>
          </div>
          <button className="px-4 py-2 bg-brand-green text-white text-sm font-bold rounded-xl hover:bg-brand-green-light hover:-translate-y-0.5 shadow-green-glow transition-all duration-150">
            Get Free Quote
          </button>
        </div>
      </div>
    </nav>
  )
}
