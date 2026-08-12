import type { ReactNode } from 'react'
import { clsx } from 'clsx'
import type { Lang } from '../types'

export function cn(...a: Array<string | false | null | undefined>) {
  return clsx(a)
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  className,
  disabled,
}: {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'ghost' | 'gold' | 'line' | 'danger' | 'ink'
  type?: 'button' | 'submit'
  className?: string
  disabled?: boolean
}) {
  const styles = {
    primary: 'bg-sage text-white hover:bg-sage-2 shadow-sm',
    ghost: 'bg-transparent text-ink hover:bg-leaf/70',
    gold: 'bg-gold text-ink hover:bg-gold-2',
    line: 'bg-card text-ink border border-line hover:border-sage/40',
    danger: 'bg-coral text-white hover:opacity-90',
    ink: 'bg-ink text-paper hover:bg-ink-2',
  } as const
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold tracking-wide transition disabled:cursor-not-allowed disabled:opacity-40',
        styles[variant],
        className,
      )}
    >
      {children}
    </button>
  )
}

export function Card({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-line bg-card shadow-[0_1px_0_rgba(21,36,29,0.04),0_18px_40px_-28px_rgba(21,36,29,0.35)]',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function Badge({
  children,
  tone = 'sage',
}: {
  children: ReactNode
  tone?: 'sage' | 'gold' | 'coral' | 'ink' | 'mute'
}) {
  const map = {
    sage: 'bg-leaf text-sage',
    gold: 'bg-gold-soft text-[#7a5e16]',
    coral: 'bg-[#f8e4de] text-coral',
    ink: 'bg-ink text-paper',
    mute: 'bg-[#efe8da] text-mute',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide',
        map[tone],
      )}
    >
      {children}
    </span>
  )
}

export function Field({
  label,
  children,
  hint,
}: {
  label: string
  children: ReactNode
  hint?: string
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
        {label}
      </span>
      {children}
      {hint ? <span className="mt-1 block text-[11px] text-mute">{hint}</span> : null}
    </label>
  )
}

export const inputClass =
  'w-full rounded-xl border border-line bg-paper/60 px-3 py-2.5 text-sm text-ink outline-none transition placeholder:text-mute/70 focus:border-sage focus:bg-card'

export function AiChip({
  label,
  score,
}: {
  label?: string
  score?: number
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-2">
      <span className="h-1.5 w-1.5 rounded-full bg-gold-2" />
      {label ?? 'AI'}
      {typeof score === 'number' ? <span className="text-paper/70">{score}%</span> : null}
    </span>
  )
}

export function SectionHead({
  kicker,
  title,
  sub,
  right,
}: {
  kicker?: string
  title: string
  sub?: string
  right?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker ? (
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
            {kicker}
          </p>
        ) : null}
        <h1 className="display text-[28px] font-medium leading-tight tracking-tight text-ink md:text-[32px]">
          {title}
        </h1>
        {sub ? <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-mute">{sub}</p> : null}
      </div>
      {right}
    </div>
  )
}

export function Meter({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
      <div
        className="h-full rounded-full bg-sage transition-all duration-700"
        style={{ width: `${Math.min(100, value)}%` }}
      />
    </div>
  )
}

export function LangBit({ lang, en, mr }: { lang: Lang; en: string; mr: string }) {
  return <>{lang === 'mr' ? mr : en}</>
}
