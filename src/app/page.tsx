'use client'

import { useRef } from 'react'
import type { UserLead } from '@/types'
import { useAudit } from '@/hooks/useAudit'
import { Hero } from '@/components/hero/Hero'
import { AuditForm } from '@/components/audit/AuditForm'
import { ApplianceBuilder } from '@/components/audit/ApplianceBuilder'
import { LeadModal } from '@/components/audit/LeadModal'
import { PlaceholderPanel } from '@/components/audit/PlaceholderPanel'
import { ResultsPanel } from '@/components/results/ResultsPanel'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { Nav } from '@/components/layout/Nav'

export default function HomePage() {
  const auditRef = useRef<HTMLDivElement>(null)
  const [user, setUser] = useState<UserLead | null>(null)
  const [showModal, setShowModal] = useState(false)

  const audit = useAudit()

  const scrollToAudit = () => {
    auditRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleCalculate = () => {
    if (!audit.canCalculate) return
    if (!user) {
      setShowModal(true)
      return
    }
    audit.triggerResults()
  }

  const handleLeadSubmit = (lead: UserLead) => {
    setUser(lead)
    setShowModal(false)
    audit.triggerResults()
  }

  return (
    <>
      <Nav/>
      {/* Lead Modal */}
      {showModal && <LeadModal onSubmit={handleLeadSubmit} />}

      {/* ── Hero ── */}
      <Hero onStartAudit={scrollToAudit} />

      {/* ── Audit Tool ── */}
      <div ref={auditRef} id="audit" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">

        {/* Intro row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-block w-4 h-0.5 bg-brand-green rounded-full" />
              <span className="text-[11px] font-bold text-brand-green uppercase tracking-[0.1em]">Energy Audit Tool</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-900 tracking-tight">
              Fill in your details &mdash; results update live on the right
            </h2>
          </div>
          <div className="flex items-center gap-2 bg-brand-green-pale border border-brand-green-mid rounded-xl px-4 py-2.5 self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-brand-green-light animate-pulse-dot" />
            <span className="text-sm font-bold text-brand-green whitespace-nowrap">Live calculation</span>
          </div>
        </div>

        {/* Two-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">

          {/* ── Left column ── */}
          <div className="flex flex-col gap-4">

            {/* Location, spend, system config */}
            <AuditForm
              config={audit.config}
              onSetState={audit.setState}
              onSetPropertyType={(v) => { audit.setPropertyType(v) }}
              onSetPowerSituation={audit.setPowerSituation}
              onSetGridHours={audit.setGridHours}
              onSetBill={audit.setBill}
              onSetFuel={audit.setFuel}
              onSetSystemType={audit.setSystemType}
              onSetBatteryType={audit.setBatteryType}
            />

            {/* Appliances */}
            <div className="bg-white rounded-2xl border border-neutral-200/70 shadow-card overflow-hidden">
              <ApplianceBuilder
                rows={audit.rows}
                addedIds={audit.addedIds}
                totalWatts={audit.totalWatts}
                dailyKWh={audit.dailyKWh}
                propertyType={audit.config.propertyType}
                onToggle={audit.toggleAppliance}
                onUpdateQty={audit.updateQty}
                onUpdateHours={audit.updateHours}
                onRemove={audit.removeRow}
                onAddCustom={audit.addCustomAppliance}
                onApplyPreset={audit.applyPreset}
                generalWatts={audit.generalWatts}
                generalHours={audit.generalHours}
                onSetGeneralWatts={audit.setGeneralWatts}
                onSetGeneralHours={audit.setGeneralHours}
              />
            </div>

            {/* Calculate button */}
            <div className="flex flex-col gap-2">
              <button
                onClick={handleCalculate}
                disabled={!audit.canCalculate}
                className={cn(
                  'w-full py-4 rounded-2xl font-black text-[16px] tracking-tight border-none transition-all duration-200',
                  audit.canCalculate
                    ? 'bg-gradient-to-r from-brand-green to-brand-green-light text-white shadow-green-glow hover:shadow-green-glow-lg hover:-translate-y-0.5 cursor-pointer'
                    : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                )}
              >
                {audit.showResults ? '🔄 Recalculate System' : '⚡ Calculate My Solar System'}
              </button>
              {!audit.canCalculate && (
                <p className="text-xs text-neutral-400 text-center">
                  Add at least one appliance above to calculate your system
                </p>
              )}
            </div>

            {/* Bottom spacer for mobile scroll comfort */}
            <div className="h-4" />
          </div>

          {/* ── Right column ── */}
          <div className="lg:sticky lg:top-[76px] lg:max-h-[calc(100vh-92px)] lg:overflow-y-auto pr-0.5">
            {!audit.showResults ? (
              <PlaceholderPanel calc={audit.calcResult} />
            ) : audit.calcResult ? (
              <ResultsPanel
                calc={audit.calcResult}
                rows={audit.rows}
                config={audit.config}
                user={user}
              />
            ) : null}
          </div>

        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="bg-neutral-950 text-white/40 border-t border-white/5 mt-0">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-green to-brand-yellow grid place-items-center text-base">☀️</div>
            <span className="font-black text-white text-lg tracking-tight">Forra <span className="text-brand-green-light">Energy</span></span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs font-medium justify-center">
            <span>audit.forra.energy</span>
            <span>hello@forra.energy</span>
            <span>Clean Energy Financing for Nigeria</span>
          </div>
          <div className="text-xs">© 2026 Forra Energy. All rights reserved.</div>
        </div>
      </footer>
    </>
  )
}
