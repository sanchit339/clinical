import type { ReactNode } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Languages,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { STEPS, stepMeta, tx } from '../i18n'
import { FLOW, go, nextStep, prevStep, useApp } from '../store'
import { Badge, Button, cn } from './ui'

export function Layout({ children }: { children: ReactNode }) {
  const { state, dispatch } = useApp()
  const { lang, step, patient, completed } = state
  const meta = stepMeta(step)
  const prev = prevStep(step)
  const next = nextStep(step)

  return (
    <div className="flex min-h-svh">
      <aside className="no-print sticky top-0 hidden h-svh w-[272px] shrink-0 flex-col bg-ink text-paper lg:flex">
        <div className="px-5 pb-4 pt-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-2/15 ring-1 ring-gold-2/30">
              <FlaskConical className="h-5 w-5 text-gold-2" />
            </div>
            <div>
              <p className="display text-xl leading-none text-paper">{tx(lang, 'brand')}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-gold-2/80">
                {tx(lang, 'demo')}
              </p>
            </div>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-paper/50">{tx(lang, 'tag')}</p>
        </div>

        <nav className="scrollbar-thin flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">
          {STEPS.map((s) => {
            const active = step === s.id
            const done = completed.includes(s.id)
            return (
              <button
                key={s.id}
                onClick={() => go(dispatch, s.id)}
                className={cn(
                  'flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition',
                  active ? 'bg-paper/10 text-paper' : 'text-paper/55 hover:bg-paper/5 hover:text-paper',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold',
                    active
                      ? 'bg-gold-2 text-ink'
                      : done
                        ? 'bg-sage-2/40 text-leaf'
                        : 'bg-paper/5 text-paper/40',
                  )}
                >
                  {done && !active ? '✓' : s.n.replace('0', '') || s.n}
                </span>
                <span>
                  <span className="block text-[13px] font-semibold">{lang === 'mr' ? s.mr : s.en}</span>
                  <span className="mt-0.5 block text-[10px] text-paper/35">
                    {lang === 'mr' ? s.hintMr : s.hintEn}
                  </span>
                </span>
              </button>
            )
          })}
        </nav>

        <div className="border-t border-paper/10 p-4">
          <p className="text-[11px] font-semibold text-paper">{tx(lang, 'doctor')}</p>
          <p className="text-[11px] text-paper/45">Kothrud · Pune</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-line bg-paper/80 px-4 py-3 backdrop-blur-md md:px-8">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
              {tx(lang, 'prototype')}
              {meta ? ` · ${meta.n}` : ''}
            </p>
            <p className="truncate text-sm font-semibold text-ink">
              {patient.name || (lang === 'mr' ? 'नवीन केस' : 'New case')}
              {patient.id ? <span className="ml-2 font-medium text-mute">{patient.id}</span> : null}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge tone="mute">{tx(lang, 'save')}</Badge>
            <Button
              variant="line"
              className="hidden sm:inline-flex"
              onClick={() => dispatch({ type: 'SET_LANG', lang: lang === 'en' ? 'mr' : 'en' })}
            >
              <Languages className="h-3.5 w-3.5" />
              {lang === 'en' ? 'मराठी' : 'English'}
            </Button>
            <Button variant="gold" onClick={() => dispatch({ type: 'LOAD_SAMPLE' })}>
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{tx(lang, 'loadSample')}</span>
              <span className="md:hidden">Sample</span>
            </Button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>

        {step !== 'welcome' ? (
          <footer className="no-print sticky bottom-0 z-20 border-t border-line bg-card/90 px-4 py-3 backdrop-blur-md md:px-8">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
              <Button
                variant="line"
                disabled={!prev}
                onClick={() => prev && go(dispatch, prev)}
              >
                <ChevronLeft className="h-4 w-4" />
                {tx(lang, 'back')}
              </Button>
              <div className="hidden items-center gap-2 text-[11px] text-mute sm:flex">
                <span>
                  {FLOW.indexOf(step) + 1} / {FLOW.length}
                </span>
                <span className="h-1 w-24 overflow-hidden rounded-full bg-line">
                  <span
                    className="block h-full bg-sage"
                    style={{
                      width: `${((FLOW.indexOf(step) + 1) / FLOW.length) * 100}%`,
                    }}
                  />
                </span>
                <button
                  className="inline-flex items-center gap-1 text-mute hover:text-ink"
                  onClick={() => dispatch({ type: 'RESET' })}
                >
                  <RotateCcw className="h-3 w-3" />
                  {tx(lang, 'reset')}
                </button>
              </div>
              <Button
                disabled={!next}
                onClick={() => {
                  dispatch({ type: 'MARK', step })
                  if (next) go(dispatch, next)
                }}
              >
                {tx(lang, 'next')}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </footer>
        ) : null}
      </div>
    </div>
  )
}
