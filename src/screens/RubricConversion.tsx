import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { sampleRubrics } from '../data'
import { go, useApp } from '../store'
import { AiChip, Badge, Button, Card, SectionHead } from '../components/ui'

export function RubricConversion() {
  const { state, dispatch } = useApp()
  const { lang, rubrics, primaryId, crossId, repertories } = state
  const [shown, setShown] = useState(rubrics.filter((r) => r.selected).length || 0)
  const source = sampleRubrics

  useEffect(() => {
    if (state.sampleLoaded && rubrics.some((r) => r.selected)) {
      setShown(source.length)
      return
    }
    if (shown >= source.length) return
    const id = window.setTimeout(() => setShown((n) => Math.min(source.length, n + 1)), 220)
    return () => window.clearTimeout(id)
  }, [shown, source.length, state.sampleLoaded, rubrics])

  const primary = repertories.find((r) => r.id === primaryId)?.name
  const cross = repertories.find((r) => r.id === crossId)?.name

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <SectionHead
        kicker="06 · NLP"
        title={lang === 'mr' ? 'AI रुब्रिक रूपांतर' : 'AI rubric conversion'}
        sub={
          lang === 'mr'
            ? '“थंड पाणी प्यायल्यावर खोकला वाढतो” → Cough – Cold drinks – Agg.'
            : 'Patient speech becomes repertory English without the doctor typing a chapter path.'
        }
        right={<AiChip label={lang === 'mr' ? 'जुळणी' : 'Matching'} />}
      />

      <div className="space-y-3">
        {source.slice(0, shown).map((r) => (
          <Card key={r.id} className="fade-up grid items-center gap-4 p-4 md:grid-cols-[1.2fr_auto_1fr_1fr]">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-mute">
                {lang === 'mr' ? 'रुग्ण म्हणाला' : 'Patient said'}
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                “{lang === 'mr' ? r.phraseMr : r.phraseEn}”
              </p>
            </div>
            <ArrowRight className="hidden h-4 w-4 text-gold md:block" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-mute">{primary}</p>
              <p className="mt-1 text-sm font-semibold text-sage">{r.primaryRubric}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-mute">{cross}</p>
              <p className="mt-1 text-sm font-semibold text-[#7a5e16]">{r.crossRubric}</p>
              <Badge tone="mute">{r.confidence}%</Badge>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6">
        <Button
          onClick={() => {
            dispatch({ type: 'SET_RUBRICS', rubrics: sampleRubrics })
            dispatch({ type: 'MARK', step: 'conversion' })
            go(dispatch, 'suggestions')
          }}
        >
          {lang === 'mr' ? 'सूचनांचे पुनरावलोकन' : 'Review suggestions'}
        </Button>
      </div>
    </div>
  )
}
