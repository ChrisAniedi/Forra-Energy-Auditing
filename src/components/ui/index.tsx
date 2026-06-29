import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

// ─── Button ───────────────────────────────────────────────────────────────────

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'yellow'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-brand-green text-white hover:bg-brand-green-light active:scale-[.98] shadow-green-glow hover:shadow-green-glow-lg hover:-translate-y-px':
              variant === 'primary',
            'bg-neutral-100 text-neutral-700 border border-neutral-200 hover:border-brand-green-mid hover:bg-brand-green-pale hover:text-brand-green':
              variant === 'secondary',
            'text-neutral-600 hover:text-brand-green hover:bg-brand-green-pale rounded-lg':
              variant === 'ghost',
            'bg-brand-yellow text-neutral-900 hover:bg-amber-400 shadow-yellow-glow hover:shadow-xl hover:-translate-y-px':
              variant === 'yellow',
          },
          {
            'text-xs px-3 py-1.5': size === 'sm',
            'text-sm px-4 py-2.5': size === 'md',
            'text-base px-6 py-3.5 font-bold tracking-tight': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'

// ─── Pill ─────────────────────────────────────────────────────────────────────

interface PillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  size?: 'sm' | 'md'
}

export function Pill({ active, size = 'md', className, children, ...props }: PillProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center rounded-full border font-semibold whitespace-nowrap transition-all duration-150',
        active
          ? 'border-brand-green bg-brand-green text-white'
          : 'border-neutral-200 bg-white text-neutral-500 hover:border-brand-green-mid hover:bg-brand-green-pale hover:text-brand-green',
        size === 'sm' ? 'text-xs px-3 py-1' : 'text-sm px-4 py-1.5',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────

interface CardProps {
  children: React.ReactNode
  className?: string
  noPad?: boolean
}

export function Card({ children, className, noPad }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl border border-neutral-200/70 shadow-card overflow-hidden',
        !noPad && 'p-0',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({
  icon, title, subtitle, badge, action, className,
}: {
  icon?: React.ReactNode
  title: string
  subtitle?: string
  badge?: React.ReactNode
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex items-center justify-between gap-3 px-5 py-4 border-b border-neutral-100', className)}>
      <div className="flex items-center gap-3 min-w-0">
        {icon && (
          <div className="w-9 h-9 rounded-xl bg-brand-green-pale grid place-items-center text-lg flex-shrink-0">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-neutral-900">{title}</span>
            {badge}
          </div>
          {subtitle && <p className="text-xs text-neutral-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  )
}

export function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-5 py-5', className)}>{children}</div>
}

// ─── FormGroup ────────────────────────────────────────────────────────────────

export function FormGroup({ label, hint, children, className }: {
  label?: string; hint?: string; children: React.ReactNode; className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label className="text-[11px] font-bold text-neutral-500 uppercase tracking-[0.05em]">
          {label}
        </label>
      )}
      {children}
      {hint && <p className="text-[11px] text-brand-green font-semibold">{hint}</p>}
    </div>
  )
}

// ─── Input ────────────────────────────────────────────────────────────────────

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  prefix?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, prefix, ...props }, ref) => (
    <div className="relative flex items-center">
      {prefix && (
        <span className="absolute left-3 text-sm font-bold text-neutral-400 pointer-events-none z-10">
          {prefix}
        </span>
      )}
      <input
        ref={ref}
        className={cn(
          'w-full rounded-[10px] border border-neutral-200 bg-white text-sm text-neutral-900 outline-none transition-all',
          'px-3 py-2.5 placeholder:text-neutral-300',
          'focus:border-brand-green focus:ring-2 focus:ring-brand-green/10',
          prefix && 'pl-8',
          className
        )}
        {...props}
      />
    </div>
  )
)
Input.displayName = 'Input'

// ─── Select ───────────────────────────────────────────────────────────────────

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: string[]
  placeholder?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, placeholder = 'Select…', ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          'w-full appearance-none rounded-[10px] border border-neutral-200 bg-white text-sm text-neutral-900 outline-none transition-all cursor-pointer',
          'px-3 py-2.5 pr-8',
          'focus:border-brand-green focus:ring-2 focus:ring-brand-green/10',
          !props.value && 'text-neutral-300',
          className
        )}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400 text-[11px]">▾</span>
    </div>
  )
)
Select.displayName = 'Select'

// ─── SectionLabel ─────────────────────────────────────────────────────────────

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-1">
      <span className="w-4 h-0.5 bg-brand-green rounded-full inline-block" />
      <span className="text-[11px] font-bold text-brand-green uppercase tracking-[0.1em]">{children}</span>
    </div>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────────

export function Badge({ children, color = 'green' }: { children: React.ReactNode; color?: 'green' | 'yellow' | 'purple' | 'amber' }) {
  const styles = {
    green: 'bg-brand-green-pale text-brand-green border-brand-green-mid',
    yellow: 'bg-brand-yellow-pale text-brand-yellow-dark border-amber-200',
    purple: 'bg-purple-50 text-purple-700 border-purple-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
  }
  return (
    <span className={cn('inline-flex items-center text-[10px] font-bold border rounded-md px-2 py-0.5', styles[color])}>
      {children}
    </span>
  )
}

// ─── Spinner ──────────────────────────────────────────────────────────────────

export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn('w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin', className)} />
  )
}
