import { useState } from 'react'
import { Search } from 'lucide-react'
import { go, useApp } from '../store'
import type { Intensity } from '../types'
import { Badge, Button, Card, SectionHead, inputClass } from '../components/ui'

const extras = [
  'COUGH – Uncovering – agg.',
  'GENERALITIES – Night – midnight, after',
  'MIND – Sympathetic',
]

export function RubricSuggestions() {
  const { state, dispatch } = useApp()
  const { lang, rubrics } = state
  const [q, setQ] = useState('')
  const [toast, setToast] = useState('')
  const selected = rubrics.filter((r) => r.selected)

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <SectionHead
        kicker="07"
        title={lang === 'mr' ? 'रुब्रिक सूचना' : 'Rubric suggestions'}
        sub={
          lang === 'mr'
            ? 'AI सुचवते; डॉक्टर निवडतात, ग्रेड देतात किंवा वगळतात. अंतिम शब्द नेहमी चिकित्सकाचा.'
            : 'AI proposes. The physician selects, grades or discards. The last word is always clinical.'
        }
        right={
          <span className="text-sm text-mute">
            {selected.length} {lang === 'mr' ? 'निवडले' : 'selected'}
          </span>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {extras.map((e) => (
          <button
            key={e}
            onClick={() => {
              setToast(e)
              window.setTimeout(() => setToast(''), 1800)
            }}
            className="rounded-full bg-gold-soft px-3 py-1.5 text-xs font-semibold text-ink hover:bg-gold/30"
          >
            + {e}
          </button>
        ))}
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
        <input
          className={`${inputClass} pl-10`}
          placeholder={lang === 'mr' ? 'रुब्रिक शोधा…' : 'Search rubric…'}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      {toast ? (
        <p className="mb-3 text-xs text-sage">
          {lang === 'mr' ? 'डेमोमध्ये जोडले:' : 'Added in demo:'} {toast}
        </p>
      ) : null}

      <Card className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-paper text-[11px] uppercase tracking-wider text-mute">
            <tr>
              <th className="px-4 py-3 font-semibold">{lang === 'mr' ? 'निवड' : 'Use'}</th>
              <th className="px-4 py-3 font-semibold">{lang === 'mr' ? 'रुब्रिक' : 'Rubric'}</th>
              <th className="px-4 py-3 font-semibold">{lang === 'mr' ? 'स्रोत' : 'Source'}</th>
              <th className="px-4 py-3 font-semibold">Grade</th>
            </tr>
          </thead>
          <tbody>
            {rubrics
              .filter(
                (r) =>
                  !q ||
                  r.primaryRubric.toLowerCase().includes(q.toLowerCase()) ||
                  r.phraseEn.toLowerCase().includes(q.toLowerCase()) ||
                  r.phraseMr.includes(q),
              )
              .map((r) => (
                <tr key={r.id} className="border-t border-line">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={r.selected}
                      onChange={() => dispatch({ type: 'TOGGLE_RUBRIC', id: r.id })}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-ink">{r.primaryRubric}</p>
                    <p className="text-xs text-mute">{lang === 'mr' ? r.phraseMr : r.phraseEn}</p>
                    {r.suggested ? <Badge tone="gold">AI extra</Badge> : null}
                  </td>
                  <td className="px-4 py-3 text-xs text-mute">{r.chapter}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {([1, 2, 3, 4] as Intensity[]).map((n) => (
                        <button
                          key={n}
                          onClick={() => dispatch({ type: 'SET_INTENSITY', id: r.id, intensity: n })}
                          className={`grade-${n} h-7 w-7 rounded-md text-xs font-bold ${
                            r.intensity === n ? 'ring-2 ring-ink' : 'opacity-50'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </Card>

      <div className="mt-6">
        <Button
          onClick={() => {
            dispatch({ type: 'MARK', step: 'suggestions' })
            go(dispatch, 'repertorization')
          }}
        >
          {lang === 'mr' ? 'रेपर्टोरायझेशन चालवा' : 'Run repertorization'}
        </Button>
      </div>
    </div>
  )
}
