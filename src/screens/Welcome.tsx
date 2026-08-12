import { ArrowRight, Mic, Scale, Sparkles } from 'lucide-react'
import { tx } from '../i18n'
import { go, useApp } from '../store'
import { Button } from '../components/ui'

export function Welcome() {
  const { state, dispatch } = useApp()
  const { lang } = state

  return (
    <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-5xl flex-col justify-center py-8">
      <img
        src="/og-hero.jpg"
        alt="Similia — a homoeopathic clinic desk"
        className="mb-8 h-48 w-full rounded-3xl object-cover shadow-[0_18px_40px_-28px_rgba(21,36,29,0.45)] ring-1 ring-line md:h-64"
      />
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
        {tx(lang, 'prototype')} · localhost
      </p>
      <h1 className="display max-w-3xl text-5xl font-medium leading-[1.05] tracking-tight text-ink md:text-7xl">
        {lang === 'mr' ? (
          <>
            होमिओपॅथीसाठी
            <br />
            <em className="text-sage">AI क्लिनिकल साथी</em>
          </>
        ) : (
          <>
            The clinic desk,
            <br />
            <em className="text-sage">reimagined with AI.</em>
          </>
        )}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-mute md:text-lg">
        {lang === 'mr'
          ? 'व्हॉइस केस टेकिंग, स्वयंचलित स्ट्रक्चरिंग, रुब्रिक रूपांतर, क्रॉस-रेपर्टरी तुलना, रेपर्टोरायझेशन आणि PDF केस शीट — बॅकएंडशिवाय, आदर्श परिस्थिती दाखवणारा इंटरॅक्टिव्ह प्रोटोटाइप.'
          : 'Voice case-taking, structured notes, rubric conversion, cross-repertory comparison, scoring, materia medica and a one-click case sheet. Frontend-only, so stakeholders can walk the ideal flow on localhost.'}
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button
          variant="ink"
          className="px-6 py-3"
          onClick={() => {
            dispatch({ type: 'LOAD_SAMPLE' })
            go(dispatch, 'dashboard')
          }}
        >
          <Sparkles className="h-4 w-4" />
          {lang === 'mr' ? 'नमुना केस उघडा' : 'Open the sample case'}
        </Button>
        <Button
          variant="line"
          className="px-6 py-3"
          onClick={() => {
            go(dispatch, 'recording')
          }}
        >
          <Mic className="h-4 w-4" />
          {lang === 'mr' ? 'नवीन केस सुरू करा' : 'Start a new case'}
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          onClick={() => dispatch({ type: 'SET_LANG', lang: lang === 'en' ? 'mr' : 'en' })}
        >
          {lang === 'en' ? 'मराठीत पाहा' : 'View in English'}
        </Button>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {[
          {
            icon: Mic,
            t: lang === 'mr' ? 'रेकॉर्ड → मजकूर' : 'Record → transcript',
            d:
              lang === 'mr'
                ? 'मराठी, हिंदी, इंग्रजी. डॉक्टर नंतर संपादित करतात.'
                : 'Marathi, Hindi or English. The doctor remains the editor.',
          },
          {
            icon: Scale,
            t: lang === 'mr' ? 'दोन रेपर्टरी एकत्र' : 'Two repertories at once',
            d:
              lang === 'mr'
                ? 'Primary + cross-reference. संबंधित रुब्रिक्स बाजूने-बाजूने.'
                : 'Primary + cross-reference. Matching rubrics side by side.',
          },
          {
            icon: Sparkles,
            t: lang === 'mr' ? 'रेमेडी + फॉलो-अप' : 'Remedy + follow-up',
            d:
              lang === 'mr'
                ? 'स्कोर, कीनोट्स, भेद आणि पुढील भेट — एका केस शीटवर.'
                : 'Score, keynotes, differentiation and next visit on one sheet.',
          },
        ].map((c) => (
          <div key={c.t} className="rounded-2xl border border-line bg-card p-5">
            <c.icon className="mb-3 h-5 w-5 text-sage" />
            <p className="font-semibold text-ink">{c.t}</p>
            <p className="mt-1 text-sm leading-relaxed text-mute">{c.d}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 max-w-3xl text-[12px] leading-relaxed text-mute">
        <Scale className="mr-1 inline h-3.5 w-3.5" />
        {tx(lang, 'license')}
      </p>
    </div>
  )
}
