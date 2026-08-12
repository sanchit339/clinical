import { useEffect, useState } from 'react'
import { caseSections } from '../data'
import { go, useApp } from '../store'
import { AiChip, Badge, Button, Card, Meter, SectionHead, inputClass } from '../components/ui'

export function Structuring() {
  const { state, dispatch } = useApp()
  const { lang, sections } = state
  const [visible, setVisible] = useState(sections.filter((s) => s.contentEn).length || 0)
  const [open, setOpen] = useState<string | null>('cc')
  const [editing, setEditing] = useState<string | null>(null)

  useEffect(() => {
    if (sections.some((s) => s.contentEn)) {
      setVisible(sections.length)
      return
    }
    setVisible(0)
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      dispatch({
        type: 'SET_SECTIONS',
        sections: caseSections.map((s, idx) =>
          idx < i ? s : { ...s, contentEn: '', contentMr: '' },
        ),
      })
      setVisible(i)
      if (i >= caseSections.length) {
        window.clearInterval(id)
        dispatch({ type: 'MARK', step: 'structuring' })
      }
    }, 280)
    return () => window.clearInterval(id)
    // Animate once when the screen mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])

  const filled = sections.filter((s) => s.contentEn).length
  const avg = Math.round(
    sections.reduce((a, s) => a + (s.contentEn ? s.confidence : 0), 0) / Math.max(filled, 1),
  )

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <SectionHead
        kicker="03"
        title={lang === 'mr' ? 'AI केस स्ट्रक्चरिंग' : 'AI case structuring'}
        sub={
          lang === 'mr'
            ? 'मुख्य तक्रार ते सहलक्षणे — दहा क्लिनिकल खोल्या, आपोआप भरलेल्या, डॉक्टर-संपादनक्षम.'
            : 'Ten clinical rooms, from chief complaint to concomitants — auto-filled, doctor-editable.'
        }
        right={<AiChip score={avg} />}
      />

      <div className="mb-5 flex items-center gap-4">
        <div className="flex-1">
          <Meter value={(filled / sections.length) * 100} />
        </div>
        <span className="text-xs text-mute">
          {filled}/{sections.length}{' '}
          {lang === 'mr' ? 'विभाग तयार' : 'sections ready'}
        </span>
      </div>

      <div className="space-y-2">
        {sections.map((s, idx) => {
          const ready = Boolean(s.contentEn) && idx < visible
          return (
            <Card key={s.id} className={ready ? 'fade-up' : 'opacity-50'}>
              <button
                className="flex w-full items-center justify-between px-5 py-4 text-left"
                onClick={() => setOpen(open === s.id ? null : s.id)}
              >
                <span>
                  <span className="mr-2 text-[11px] font-bold text-gold">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-semibold">
                    {lang === 'mr' ? s.titleMr : s.titleEn}
                  </span>
                </span>
                {ready ? <Badge tone="sage">{s.confidence}%</Badge> : <Badge tone="mute">…</Badge>}
              </button>
              {open === s.id && ready ? (
                <div className="border-t border-line px-5 py-4">
                  {editing === s.id ? (
                    <textarea
                      className={`${inputClass} min-h-28`}
                      value={lang === 'mr' ? s.contentMr : s.contentEn}
                      onChange={(e) =>
                        dispatch({
                          type: 'EDIT_SECTION',
                          id: s.id,
                          contentEn: lang === 'mr' ? s.contentEn : e.target.value,
                          contentMr: lang === 'mr' ? e.target.value : s.contentMr,
                        })
                      }
                    />
                  ) : (
                    <p className="text-sm leading-7 text-ink">{lang === 'mr' ? s.contentMr : s.contentEn}</p>
                  )}
                  <div className="mt-3 flex gap-2">
                    <Button variant="line" onClick={() => setEditing(editing === s.id ? null : s.id)}>
                      {editing === s.id
                        ? lang === 'mr'
                          ? 'जतन'
                          : 'Save'
                        : lang === 'mr'
                          ? 'संपादन'
                          : 'Edit'}
                    </Button>
                  </div>
                </div>
              ) : null}
            </Card>
          )
        })}
      </div>

      <div className="mt-6">
        <Button
          onClick={() => {
            dispatch({ type: 'SET_SECTIONS', sections: caseSections })
            dispatch({ type: 'MARK', step: 'structuring' })
            go(dispatch, 'repertories')
          }}
        >
          {lang === 'mr' ? 'रेपर्टरी लायब्ररी' : 'Open repertory library'}
        </Button>
      </div>
    </div>
  )
}
