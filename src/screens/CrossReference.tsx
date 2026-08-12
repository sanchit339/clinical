import { ArrowLeftRight } from 'lucide-react'
import { sampleRubrics } from '../data'
import { go, useApp } from '../store'
import { Badge, Button, Card, Field, SectionHead } from '../components/ui'

export function CrossReference() {
  const { state, dispatch } = useApp()
  const { lang, repertories, primaryId, crossId, rubrics } = state
  const enabled = repertories.filter((r) => r.enabled)
  const primary = repertories.find((r) => r.id === primaryId)
  const cross = repertories.find((r) => r.id === crossId)
  const rows = rubrics.some((r) => r.selected) ? rubrics.filter((r) => r.selected) : sampleRubrics.slice(0, 6)

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <SectionHead
        kicker="05"
        title={lang === 'mr' ? 'प्राथमिक व क्रॉस रेफरन्स' : 'Primary & cross reference'}
        sub={
          lang === 'mr'
            ? 'एका रेपर्टरीला नेता करा, दुसरीला साक्षीदार. संबंधित रुब्रिक्स एकाच टेबलमध्ये.'
            : 'One repertory leads, the second testifies. Related rubrics appear in a single table.'
        }
      />

      <div className="mb-6 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-end">
        <Field label={lang === 'mr' ? 'प्राथमिक रेपर्टरी' : 'Primary repertory'}>
          <select
            className="w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm"
            value={primaryId}
            onChange={(e) => dispatch({ type: 'SET_PRIMARY', id: e.target.value })}
          >
            {enabled.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </Field>
        <div className="hidden pb-2 md:block">
          <ArrowLeftRight className="h-5 w-5 text-gold" />
        </div>
        <Field label={lang === 'mr' ? 'क्रॉस-रेफरन्स' : 'Cross-reference repertory'}>
          <select
            className="w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm"
            value={crossId}
            onChange={(e) => dispatch({ type: 'SET_CROSS', id: e.target.value })}
          >
            {enabled.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Card className="overflow-hidden">
        <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-line bg-paper px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
          <span>{lang === 'mr' ? 'रुग्णाचे वाक्य' : 'Patient phrase'}</span>
          <span>{primary?.name ?? 'Primary'}</span>
          <span>{cross?.name ?? 'Cross'}</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.id}
            className="grid grid-cols-[1.1fr_1fr_1fr] gap-3 border-b border-line px-5 py-3.5 text-sm last:border-0"
          >
            <p className="text-ink">{lang === 'mr' ? r.phraseMr : r.phraseEn}</p>
            <p>
              <Badge tone="sage">{r.primaryRubric}</Badge>
            </p>
            <p>
              <Badge tone="gold">{r.crossRubric}</Badge>
            </p>
          </div>
        ))}
      </Card>

      <p className="mt-3 text-xs text-mute">
        {lang === 'mr'
          ? 'डेमो मजकूर — पूर्ण रेपर्टरी कॉपी नाही. उत्पादनात अधिकृत इंडेक्स जोडावा.'
          : 'Demo language only — not a copy of any full repertory. Production would query a licensed index.'}
      </p>

      <div className="mt-6">
        <Button
          onClick={() => {
            dispatch({ type: 'MARK', step: 'crossref' })
            go(dispatch, 'conversion')
          }}
        >
          {lang === 'mr' ? 'रुब्रिक रूपांतर पहा' : 'See rubric conversion'}
        </Button>
      </div>
    </div>
  )
}
