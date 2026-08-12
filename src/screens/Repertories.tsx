import { useState } from 'react'
import { Lock, ShieldAlert, Upload } from 'lucide-react'
import { go, useApp } from '../store'
import { Badge, Button, Card, SectionHead } from '../components/ui'
import { tx } from '../i18n'

export function Repertories() {
  const { state, dispatch } = useApp()
  const { lang, repertories } = state
  const [dropped, setDropped] = useState(false)

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <SectionHead
        kicker="04"
        title={lang === 'mr' ? 'रेपर्टरी डेटाबेस' : 'Repertory library'}
        sub={
          lang === 'mr'
            ? 'Synthesis, Kent, BBCR, Boericke, TPB, Phatak, Murphy — उत्पादनात फक्त परवानाधारक किंवा अधिकृत डिजिटल स्रोत.'
            : 'Synthesis, Kent, BBCR, Boericke, TPB, Phatak, Murphy — production must use a licence or an official digital source.'
        }
      />

      <div className="mb-5 flex items-start gap-3 rounded-2xl border border-gold/40 bg-gold-soft/70 px-4 py-3 text-sm text-ink">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        <p>{tx(lang, 'license')}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {repertories.map((r) => (
          <Card key={r.id} className="flex flex-col p-5">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="display text-xl leading-tight">{r.name}</p>
                <p className="mt-1 text-xs text-mute">
                  {r.author} · {r.edition}
                </p>
              </div>
              {r.licensed ? (
                <Badge tone="sage">{lang === 'mr' ? 'वापरयोग्य' : 'Clear to demo'}</Badge>
              ) : (
                <Badge tone="coral">
                  <Lock className="h-3 w-3" />
                  {lang === 'mr' ? 'परवाना' : 'Licence'}
                </Badge>
              )}
            </div>
            <p className="mb-4 flex-1 text-sm leading-relaxed text-mute">
              {lang === 'mr' ? r.noteMr : r.noteEn}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider text-mute">{r.rubricCount}</span>
              <button
                onClick={() => dispatch({ type: 'TOGGLE_REP', id: r.id })}
                className={`relative h-6 w-11 rounded-full transition ${
                  r.enabled ? 'bg-sage' : 'bg-line'
                }`}
                aria-label={`Toggle ${r.name}`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${
                    r.enabled ? 'left-5' : 'left-0.5'
                  }`}
                />
              </button>
            </div>
            {r.optional ? (
              <p className="mt-3 text-[11px] text-gold">
                {lang === 'mr' ? 'पर्यायी मॉड्यूल' : 'Optional module'}
              </p>
            ) : null}
          </Card>
        ))}

        <button
          onClick={() => setDropped(true)}
          className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-card/60 p-5 text-center hover:border-sage/50"
        >
          <Upload className="mb-2 h-5 w-5 text-sage" />
          <p className="text-sm font-semibold">
            {dropped
              ? lang === 'mr'
                ? 'डेमो: फाइल स्वीकारली (साठवली नाही)'
                : 'Demo: file accepted (not stored)'
              : lang === 'mr'
                ? 'परवानाधारक डेटाबेस अपलोड'
                : 'Upload a licensed database'}
          </p>
          <p className="mt-1 text-xs text-mute">.xml · .json · vendor pack</p>
        </button>
      </div>

      <div className="mt-6">
        <Button
          onClick={() => {
            dispatch({ type: 'MARK', step: 'repertories' })
            go(dispatch, 'crossref')
          }}
        >
          {lang === 'mr' ? 'प्राथमिक व क्रॉस-रेफ निवडा' : 'Choose primary & cross-ref'}
        </Button>
      </div>
    </div>
  )
}
