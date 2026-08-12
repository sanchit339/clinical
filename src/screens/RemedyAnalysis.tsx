import { useState } from 'react'
import { remedies } from '../data'
import { go, useApp } from '../store'
import { Badge, Button, Card, SectionHead } from '../components/ui'

const tabs = ['mm', 'keynotes', 'diff', 'related', 'follow'] as const
type Tab = (typeof tabs)[number]

export function RemedyAnalysis() {
  const { state, dispatch } = useApp()
  const { lang, selectedRemedy } = state
  const [tab, setTab] = useState<Tab>('mm')
  const rx = remedies.find((r) => r.name === selectedRemedy) ?? remedies[0]
  const compare = remedies.filter((r) => r.name !== rx.name).slice(0, 2)

  const labels: Record<Tab, { en: string; mr: string }> = {
    mm: { en: 'Materia medica', mr: 'मटेरिया मेडिका' },
    keynotes: { en: 'Keynotes', mr: 'कीनोट्स' },
    diff: { en: 'Differentiation', mr: 'भेद' },
    related: { en: 'Related remedies', mr: 'संबंधित रेमेडी' },
    follow: { en: 'Follow-up', mr: 'फॉलो-अप' },
  }

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <SectionHead
        kicker="09"
        title={lang === 'mr' ? 'रेमेडी विश्लेषण' : 'Remedy analysis'}
        sub={
          lang === 'mr'
            ? 'स्कोरानंतरही सिमिलिमम निवड चिकित्सकाची. येथे तुलना, कीनोट्स व पुढील भेटीचा मार्ग.'
            : 'Ranking is not the similimum. Compare, read keynotes, and plan the follow-up.'
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {remedies.map((r) => (
          <button
            key={r.name}
            onClick={() => dispatch({ type: 'SELECT_REMEDY', name: r.name })}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              r.name === rx.name ? 'bg-ink text-paper' : 'bg-card ring-1 ring-line text-mute'
            }`}
          >
            {r.abbr} · {r.score}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="display text-4xl">{rx.name}</p>
              <p className="mt-1 text-sm text-mute">
                {lang === 'mr' ? 'स्कोर' : 'Score'} {rx.score} · {lang === 'mr' ? 'कव्हरेज' : 'coverage'}{' '}
                {rx.coverage}
              </p>
            </div>
            <Badge tone="sage">{lang === 'mr' ? 'प्राथमिक निवड' : 'Working choice'}</Badge>
          </div>

          <div className="mb-4 flex flex-wrap gap-1">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  tab === t ? 'bg-sage text-white' : 'text-mute hover:bg-paper'
                }`}
              >
                {lang === 'mr' ? labels[t].mr : labels[t].en}
              </button>
            ))}
          </div>

          {tab === 'mm' && (
            <p className="text-[15px] leading-8 text-ink">{lang === 'mr' ? rx.mmMr : rx.mm}</p>
          )}
          {tab === 'keynotes' && (
            <ul className="space-y-2">
              {(lang === 'mr' ? rx.keynotesMr : rx.keynotes).map((k) => (
                <li key={k} className="rounded-xl bg-paper px-3 py-2 text-sm">
                  {k}
                </li>
              ))}
            </ul>
          )}
          {tab === 'diff' && (
            <p className="text-[15px] leading-8 text-ink">
              {lang === 'mr' ? rx.differentiationMr : rx.differentiation}
            </p>
          )}
          {tab === 'related' && (
            <div className="flex flex-wrap gap-2">
              {rx.related.map((name) => (
                <button
                  key={name}
                  className="rounded-full bg-leaf px-3 py-1.5 text-sm font-semibold text-sage"
                  onClick={() => dispatch({ type: 'SELECT_REMEDY', name })}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
          {tab === 'follow' && (
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-7">
              {(lang === 'mr' ? rx.followupMr : rx.followup).map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ol>
          )}
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <p className="mb-3 text-sm font-semibold">
              {lang === 'mr' ? 'तुलना' : 'Side-by-side'}
            </p>
            {compare.map((c) => (
              <button
                key={c.name}
                onClick={() => dispatch({ type: 'SELECT_REMEDY', name: c.name })}
                className="mb-3 block w-full rounded-xl bg-paper p-3 text-left last:mb-0"
              >
                <p className="text-sm font-semibold">
                  {c.name} <span className="text-mute">{c.score}</span>
                </p>
                <p className="mt-1 text-xs leading-5 text-mute">
                  {(lang === 'mr' ? c.keynotesMr : c.keynotes)[0]}
                </p>
              </button>
            ))}
          </Card>
          <Button
            className="w-full"
            onClick={() => {
              dispatch({
                type: 'SET_RX',
                patch: {
                  prescription: `${rx.name} 200`,
                  prescriptionMr: `${rx.name} 200`,
                  dose:
                    'One globule in ½ cup water. Single dose this morning.',
                  doseMr: '½ वाटी पाण्यात एक गोळी. आज सकाळी एकच डोस.',
                  followupDate: '2026-08-19',
                },
              })
              dispatch({ type: 'MARK', step: 'analysis' })
              go(dispatch, 'casesheet')
            }}
          >
            {lang === 'mr' ? 'केस शीट तयार करा' : 'Build case sheet'}
          </Button>
        </div>
      </div>
    </div>
  )
}
