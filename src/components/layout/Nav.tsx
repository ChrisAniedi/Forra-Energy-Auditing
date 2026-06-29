'use client'

import { cn } from '@/lib/utils'

const NAV_LINKS = ['Solar Audit', 'Financing', 'Commercial', 'FAQs']

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-neutral-200/70 shadow-[0_1px_0_rgba(0,0,0,.03)]">
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-6">

        {/* ── Logo ── */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2.5 cursor-pointer rounded-xl -ml-1 px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40"
        >
          <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-brand-green to-brand-yellow grid place-items-center text-[18px] shadow-green-glow flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
            ☀️
          </div>
          <span className="font-black text-[19px] text-neutral-900 tracking-[-0.02em] leading-none">
            Forra <span className="text-brand-green">Energy</span>
          </span>
        </button>

        {/* ── Nav links — optically centered, desktop only ── */}
        <div className="hidden lg:flex items-center gap-0.5 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href="#"
              aria-current={i === 0 ? 'page' : undefined}
              className={cn(
                'px-3.5 py-2 text-sm font-medium rounded-lg transition-colors',
                i === 0
                  ? 'text-neutral-900'
                  : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100'
              )}
            >
              {link}
            </a>
          ))}
        </div>

        {/* ── Right ── */}
        <div className="flex items-center gap-3">
          <div className="hidden xl:inline-flex items-center gap-1.5 text-neutral-500">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green-light animate-pulse-dot" />
            <span className="text-xs font-semibold tracking-tight">Live calculator</span>
          </div>
          <span className="hidden xl:block w-px h-5 bg-neutral-200" />
          <button className="px-4 py-2 bg-brand-green text-white text-sm font-bold rounded-xl hover:bg-brand-green-light hover:-translate-y-0.5 shadow-green-glow transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 focus-visible:ring-offset-2">
            Get Free Quote
          </button>
        </div>
      </div>
    </nav>
  )
}
