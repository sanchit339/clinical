import { useEffect, useMemo, useState } from 'react'
import { Languages, Pencil, Sparkles } from 'lucide-react'
import { sampleTranscriptEn, sampleTranscriptMr } from '../data'
import { go, useApp } from '../store'
import { AiChip, Badge, Button, Card, SectionHead, inputClass } from '../components/ui'

export function Transcript() {
  const { state, dispatch } = useApp()
  const { lang, transcriptMr, transcriptEn, transcriptLang } = state
  const [streaming, setStreaming] = useState(false)
  const [shown, setShown] = useState(transcriptMr)
  const [editing, setEditing] = useState(false)

  const source = useMemo(() => {
    if (transcriptLang === 'en') return transcriptEn || sampleTranscriptEn
    return transcriptMr || sampleTranscriptMr
  }, [transcriptLang, transcriptEn, transcriptMr])

  function runStream() {
    const fullMr = transcriptMr || sampleTranscriptMr
    const fullEn = transcriptEn || sampleTranscriptEn
    if (!transcriptMr) {
      dispatch({ type: 'SET_TRANSCRIPT', mr: fullMr, en: fullEn })
    }
    setStreaming(true)
    setShown('')
    let i = 0
    const text = transcriptLang === 'en' ? fullEn : fullMr
    const id = window.setInterval(() => {
      i += 3
      setShown(text.slice(0, i))
      if (i >= text.length) {
        window.clearInterval(id)
        setStreaming(false)
        dispatch({ type: 'MARK', step: 'transcript' })
      }
    }, 18)
  }

  useEffect(() => {
    if (!transcriptMr && !streaming) {
      runStream()
    } else {
      setShown(source)
    }
    // initial auto-demo only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const live = editing ? source : shown || source

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <SectionHead
        kicker="02 · NLP"
        title={lang === 'mr' ? 'AI स्पीच टू टेक्स्ट' : 'AI speech to text'}
        sub={
          lang === 'mr'
            ? 'रुग्ण जे बोलतो ते मराठी, हिंदी किंवा इंग्रजीत अचूक मजकुरात. डॉक्टर नेहमी संपादक राहतात.'
            : 'Whatever the patient said — Marathi, Hindi or English — becomes an editable clinical transcript.'
        }
        right={<AiChip score={96} />}
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {(['mr', 'hi', 'en'] as const).map((code) => (
          <button
            key={code}
            onClick={() => {
              dispatch({ type: 'SET_TRANSCRIPT_LANG', lang: code })
              if (code === 'en') setShown(transcriptEn || sampleTranscriptEn)
              else setShown(transcriptMr || sampleTranscriptMr)
            }}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              transcriptLang === code ? 'bg-ink text-paper' : 'bg-card text-mute ring-1 ring-line'
            }`}
          >
            {code === 'mr' ? 'मराठी' : code === 'hi' ? 'हिंदी (demo)' : 'English'}
          </button>
        ))}
        <Badge tone="gold">{lang === 'mr' ? 'आत्मविश्वास ९६%' : 'Confidence 96%'}</Badge>
        <Button variant="line" onClick={runStream}>
          <Sparkles className="h-3.5 w-3.5" />
          {lang === 'mr' ? 'पुन्हा ट्रान्सक्राइब' : 'Re-run transcription'}
        </Button>
        <Button variant="ghost" onClick={() => setEditing((v) => !v)}>
          <Pencil className="h-3.5 w-3.5" />
          {editing ? (lang === 'mr' ? 'पूर्वावस्था' : 'Preview') : lang === 'mr' ? 'संपादन' : 'Edit'}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="p-6 lg:col-span-3">
          {editing ? (
            <textarea
              className={`${inputClass} min-h-[380px] resize-y leading-8`}
              value={transcriptLang === 'en' ? transcriptEn : transcriptMr}
              onChange={(e) =>
                transcriptLang === 'en'
                  ? dispatch({ type: 'EDIT_TRANSCRIPT_EN', text: e.target.value })
                  : dispatch({ type: 'EDIT_TRANSCRIPT_MR', text: e.target.value })
              }
            />
          ) : (
            <p className="mr-text whitespace-pre-wrap text-[17px] leading-8 text-ink">
              {live}
              {streaming ? <span className="caret" /> : null}
            </p>
          )}
        </Card>
        <div className="space-y-4 lg:col-span-2">
          <Card className="p-5">
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Languages className="h-4 w-4 text-sage" />
              {lang === 'mr' ? 'समांतर इंग्रजी' : 'Parallel English'}
            </p>
            <p className="text-sm leading-7 text-mute">{transcriptEn || sampleTranscriptEn}</p>
          </Card>
          <Card className="p-5">
            <p className="text-sm font-semibold">{lang === 'mr' ? 'ओळखलेले संकेत' : 'Signals noticed'}</p>
            <ul className="mt-3 space-y-2 text-sm text-mute">
              <li>· {lang === 'mr' ? 'वेळ — रात्री २ वाजता' : 'Time modality — 2 a.m.'}</li>
              <li>· {lang === 'mr' ? 'थंड पाणी — इच्छा + वाढ' : 'Cold drinks — desire + aggravation'}</li>
              <li>· {lang === 'mr' ? 'राग → पश्चात्ताप' : 'Anger followed by repentance'}</li>
              <li>· {lang === 'mr' ? 'कौटुंबिक दमा' : 'Family asthma'}</li>
            </ul>
            <Button
              className="mt-5 w-full"
              onClick={() => {
                dispatch({ type: 'MARK', step: 'transcript' })
                go(dispatch, 'structuring')
              }}
            >
              {lang === 'mr' ? 'केस स्ट्रक्चर करा' : 'Structure the case'}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
