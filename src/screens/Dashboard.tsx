import { ArrowUpRight, BookOpen, Clock3, Stethoscope } from 'lucide-react'
import { clinicCases, pastCases } from '../data'
import { go, useApp } from '../store'
import { Badge, Button, Card, SectionHead } from '../components/ui'

const statusTone = {
  Draft: 'mute',
  'In repertory': 'gold',
  Prescribed: 'sage',
  'Follow-up': 'ink',
} as const

export function Dashboard() {
  const { state, dispatch } = useApp()
  const { lang } = state

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <SectionHead
        kicker={lang === 'mr' ? 'आज · १२ ऑगस्ट २०२६' : 'Today · 12 Aug 2026'}
        title={lang === 'mr' ? 'क्लिनिक बोर्ड' : 'Clinic board'}
        sub={
          lang === 'mr'
            ? 'चार केसेस चालू आहेत. AI ला रात्रीच्या खोकल्याच्या तीन जुळणाऱ्या जुन्या केसेस आठवल्या.'
            : 'Four cases in motion. The AI already remembers three similar night-cough pictures from this clinic.'
        }
        right={
          <Button variant="ink" onClick={() => go(dispatch, 'recording')}>
            <Stethoscope className="h-4 w-4" />
            {lang === 'mr' ? 'नवीन केस' : 'New case'}
          </Button>
        }
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {[
          { n: '12', l: lang === 'mr' ? 'आजचे अपॉइंटमेंट' : 'Appointments today' },
          { n: '3', l: lang === 'mr' ? 'रेपर्टरी प्रगतीत' : 'In repertorization' },
          { n: '86%', l: lang === 'mr' ? '७-दिवस फॉलो-अप दर' : '7-day follow-up rate' },
        ].map((s) => (
          <Card key={s.l} className="px-5 py-4">
            <p className="display text-3xl text-ink">{s.n}</p>
            <p className="mt-1 text-xs text-mute">{s.l}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <p className="text-sm font-semibold">{lang === 'mr' ? 'आजचे केसेस' : "Today's cases"}</p>
            <Clock3 className="h-4 w-4 text-mute" />
          </div>
          <ul>
            {clinicCases.map((c) => (
              <li
                key={c.id}
                className="flex cursor-pointer items-center justify-between gap-3 border-b border-line px-5 py-3.5 last:border-0 hover:bg-paper/70"
                onClick={() => {
                  if (c.id === 'SIM-2026-0847') {
                    dispatch({ type: 'LOAD_SAMPLE' })
                    go(dispatch, 'recording')
                  }
                }}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {c.name}{' '}
                    <span className="font-medium text-mute">
                      · {c.age}
                      {c.sex === 'Female' ? 'F' : c.sex === 'Male' ? 'M' : ''}
                    </span>
                  </p>
                  <p className="truncate text-xs text-mute">
                    {c.id} · {lang === 'mr' ? c.complaintMr : c.complaint}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Badge tone={statusTone[c.status]}>{lang === 'mr' ? c.statusMr : c.status}</Badge>
                  <span className="text-[11px] text-mute">{c.time}</span>
                  <ArrowUpRight className="h-4 w-4 text-mute" />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <p className="text-sm font-semibold">
              {lang === 'mr' ? 'मागील केसेसवरून शिकणे' : 'Learning from previous cases'}
            </p>
            <BookOpen className="h-4 w-4 text-mute" />
          </div>
          <div className="space-y-3 p-5">
            <p className="text-xs leading-relaxed text-mute">
              {lang === 'mr'
                ? 'या क्लिनिकमध्ये “रात्रीचा खोकला + थंड पाणी” या चित्रावर Phosphorus २/२ वेळा उपयोगी ठरले.'
                : 'In this clinic, “night cough + cold drinks” resolved with Phosphorus in 2 of 2 similar pictures.'}
            </p>
            {pastCases.map((p) => (
              <div key={p.id} className="rounded-xl bg-paper px-3 py-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-ink">{p.patient}</p>
                  <span className="text-[10px] text-mute">{p.date}</span>
                </div>
                <p className="mt-1 text-[11px] text-mute">{lang === 'mr' ? p.complaintMr : p.complaint}</p>
                <p className="mt-1 text-[11px] font-semibold text-sage">
                  {p.remedy} · {lang === 'mr' ? p.outcomeMr : p.outcome}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
