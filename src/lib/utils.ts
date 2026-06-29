import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format number with Nigerian locale */
export function fmt(n: number): string {
  return new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 }).format(n || 0)
}

/** Format as Naira */
export function fmtNaira(n: number): string {
  return `₦${fmt(n)}`
}

/** Format kWh */
export function fmtKWh(n: number, decimals = 2): string {
  return `${n.toFixed(decimals)} kWh`
}

/** Generate a short unique id */
export function generateId(): string {
  return Math.random().toString(36).slice(2, 9)
}

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
