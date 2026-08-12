import { Layout } from './components/Layout'
import { STEPS } from './i18n'
import { CaseSheet } from './screens/CaseSheet'
import { CrossReference } from './screens/CrossReference'
import { Dashboard } from './screens/Dashboard'
import { Recording } from './screens/Recording'
import { RemedyAnalysis } from './screens/RemedyAnalysis'
import { Repertorization } from './screens/Repertorization'
import { Repertories } from './screens/Repertories'
import { RubricConversion } from './screens/RubricConversion'
import { RubricSuggestions } from './screens/RubricSuggestions'
import { Structuring } from './screens/Structuring'
import { Transcript } from './screens/Transcript'
import { Welcome } from './screens/Welcome'
import { go, useApp } from './store'

export default function App() {
  const { state, dispatch } = useApp()
  const { step, lang } = state

  const screen = (() => {
    switch (step) {
      case 'welcome':
        return <Welcome />
      case 'dashboard':
        return <Dashboard />
      case 'recording':
        return <Recording />
      case 'transcript':
        return <Transcript />
      case 'structuring':
        return <Structuring />
      case 'repertories':
        return <Repertories />
      case 'crossref':
        return <CrossReference />
      case 'conversion':
        return <RubricConversion />
      case 'suggestions':
        return <RubricSuggestions />
      case 'repertorization':
        return <Repertorization />
      case 'analysis':
        return <RemedyAnalysis />
      case 'casesheet':
        return <CaseSheet />
      default:
        return <Welcome />
    }
  })()

  if (step === 'welcome') {
    return (
      <div className="min-h-svh px-5">
        <div className="mx-auto flex max-w-5xl items-center justify-between py-5">
          <p className="display text-xl">Similia</p>
          <select
            className="rounded-full border border-line bg-card px-3 py-1.5 text-xs"
            value="welcome"
            onChange={(e) => {
              const next = e.target.value as typeof step
              if (next !== 'welcome') dispatch({ type: 'LOAD_SAMPLE' })
              go(dispatch, next)
            }}
          >
            <option value="welcome">{lang === 'mr' ? 'स्वागत' : 'Welcome'}</option>
            {STEPS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.n} {lang === 'mr' ? s.mr : s.en}
              </option>
            ))}
          </select>
        </div>
        {screen}
      </div>
    )
  }

  return (
    <Layout>
      <div className="mb-4 lg:hidden">
        <select
          className="w-full rounded-xl border border-line bg-card px-3 py-2 text-sm"
          value={step}
          onChange={(e) => go(dispatch, e.target.value as typeof step)}
        >
          {STEPS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.n} · {lang === 'mr' ? s.mr : s.en}
            </option>
          ))}
        </select>
      </div>
      {screen}
    </Layout>
  )
}
