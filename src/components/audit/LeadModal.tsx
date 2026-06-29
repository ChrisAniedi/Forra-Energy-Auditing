'use client'

import { useState } from 'react'
import type { UserLead } from '@/types'

interface LeadModalProps {
  onSubmit: (lead: UserLead) => void
}

export function LeadModal({ onSubmit }: LeadModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  const isValid = name.trim().length > 1 && email.includes('@') && phone.length >= 10

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-[#091A0F]/80 backdrop-blur-lg animate-fade-in px-4">
      <div className="bg-white rounded-3xl p-8 md:p-10 max-w-[420px] w-full shadow-[0_32px_80px_rgba(0,0,0,0.4)] animate-fade-up">
        <div className="text-center mb-7">
          <span className="text-5xl block mb-3 drop-shadow-md">☀️</span>
          <h2 className="text-2xl font-black text-neutral-900 tracking-tight mb-2">Almost there!</h2>
          <p className="text-sm text-neutral-500 leading-relaxed">
            Enter your details to view your personalised solar design and receive a free PDF report.
          </p>
        </div>

        <div className="flex flex-col gap-3.5 mb-5">
          {[
            { label: 'Full Name', value: name, onChange: setName, placeholder: 'e.g. Adaeze Okonkwo', type: 'text' },
            { label: 'Email Address', value: email, onChange: setEmail, placeholder: 'you@example.com', type: 'email' },
            { label: 'Phone Number', value: phone, onChange: setPhone, placeholder: 'e.g. 08012345678', type: 'tel' },
          ].map(({ label, value, onChange, placeholder, type }) => (
            <div key={label} className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-neutral-500 uppercase tracking-[0.05em]">{label}</label>
              <input
                type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-300 focus:border-brand-green focus:ring-2 focus:ring-brand-green/10 transition-all" />
            </div>
          ))}
        </div>

        <button
          onClick={() => isValid && onSubmit({ name, email, phone })}
          disabled={!isValid}
          className="w-full py-3.5 rounded-xl font-bold text-[15px] tracking-tight transition-all duration-200
            disabled:bg-neutral-100 disabled:text-neutral-400 disabled:cursor-not-allowed
            enabled:bg-gradient-to-r enabled:from-brand-green enabled:to-brand-green-light enabled:text-white
            enabled:shadow-green-glow enabled:hover:shadow-green-glow-lg enabled:hover:-translate-y-0.5"
        >
          View My Solar Design →
        </button>

        <p className="text-center text-xs text-neutral-400 mt-3">
          🔒 Your data is private · No spam, ever
        </p>
      </div>
    </div>
  )
}
