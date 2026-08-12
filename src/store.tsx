import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react'
import {
  caseSections,
  emptyPatient,
  repertories as seedRepertories,
  samplePatient,
  samplePrescription,
  sampleRubrics,
  sampleTranscriptEn,
  sampleTranscriptMr,
} from './data'
import type {
  CaseSection,
  Intensity,
  Lang,
  Patient,
  RecordingStatus,
  Repertory,
  RubricRow,
  Sex,
  StepId,
} from './types'

export const FLOW: StepId[] = [
  'dashboard',
  'recording',
  'transcript',
  'structuring',
  'repertories',
  'crossref',
  'conversion',
  'suggestions',
  'repertorization',
  'analysis',
  'casesheet',
]

export interface State {
  lang: Lang
  step: StepId
  patient: Patient
  recording: RecordingStatus
  elapsed: number
  transcriptMr: string
  transcriptEn: string
  transcriptLang: 'mr' | 'hi' | 'en'
  sections: CaseSection[]
  repertories: Repertory[]
  primaryId: string
  crossId: string
  rubrics: RubricRow[]
  selectedRemedy: string
  prescription: string
  prescriptionMr: string
  dose: string
  doseMr: string
  followupDate: string
  notes: string
  notesMr: string
  completed: StepId[]
  sampleLoaded: boolean
}

const initial: State = {
  lang: 'en',
  step: 'welcome',
  patient: emptyPatient,
  recording: 'idle',
  elapsed: 0,
  transcriptMr: '',
  transcriptEn: '',
  transcriptLang: 'mr',
  sections: caseSections.map((s) => ({ ...s, contentEn: '', contentMr: '' })),
  repertories: seedRepertories,
  primaryId: 'synthesis',
  crossId: 'kent',
  rubrics: sampleRubrics.map((r) => ({ ...r, selected: false })),
  selectedRemedy: 'Phosphorus',
  prescription: '',
  prescriptionMr: '',
  dose: '',
  doseMr: '',
  followupDate: '',
  notes: '',
  notesMr: '',
  completed: [],
  sampleLoaded: false,
}

type Action =
  | { type: 'SET_LANG'; lang: Lang }
  | { type: 'SET_STEP'; step: StepId }
  | { type: 'PATCH_PATIENT'; patch: Partial<Patient> }
  | { type: 'SET_SEX'; sex: Sex }
  | { type: 'SET_RECORDING'; status: RecordingStatus }
  | { type: 'TICK' }
  | { type: 'SET_ELAPSED'; n: number }
  | { type: 'SET_TRANSCRIPT'; mr: string; en: string }
  | { type: 'EDIT_TRANSCRIPT_MR'; text: string }
  | { type: 'EDIT_TRANSCRIPT_EN'; text: string }
  | { type: 'SET_TRANSCRIPT_LANG'; lang: 'mr' | 'hi' | 'en' }
  | { type: 'SET_SECTIONS'; sections: CaseSection[] }
  | { type: 'EDIT_SECTION'; id: string; contentEn: string; contentMr: string }
  | { type: 'TOGGLE_REP'; id: string }
  | { type: 'SET_PRIMARY'; id: string }
  | { type: 'SET_CROSS'; id: string }
  | { type: 'SET_RUBRICS'; rubrics: RubricRow[] }
  | { type: 'TOGGLE_RUBRIC'; id: string }
  | { type: 'SET_INTENSITY'; id: string; intensity: Intensity }
  | { type: 'SELECT_REMEDY'; name: string }
  | { type: 'SET_RX'; patch: Partial<Pick<State, 'prescription' | 'prescriptionMr' | 'dose' | 'doseMr' | 'followupDate' | 'notes' | 'notesMr'>> }
  | { type: 'MARK'; step: StepId }
  | { type: 'LOAD_SAMPLE' }
  | { type: 'RESET' }

function mark(list: StepId[], step: StepId): StepId[] {
  return list.includes(step) ? list : [...list, step]
}

function newCaseId() {
  const n = Math.floor(8000 + Math.random() * 900)
  return `SIM-2026-${n}`
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_LANG':
      return { ...state, lang: action.lang }
    case 'SET_STEP':
      return { ...state, step: action.step }
    case 'PATCH_PATIENT':
      return { ...state, patient: { ...state.patient, ...action.patch } }
    case 'SET_SEX':
      return { ...state, patient: { ...state.patient, sex: action.sex } }
    case 'SET_RECORDING':
      return { ...state, recording: action.status }
    case 'TICK':
      return { ...state, elapsed: state.elapsed + 1 }
    case 'SET_ELAPSED':
      return { ...state, elapsed: action.n }
    case 'SET_TRANSCRIPT':
      return { ...state, transcriptMr: action.mr, transcriptEn: action.en }
    case 'EDIT_TRANSCRIPT_MR':
      return { ...state, transcriptMr: action.text }
    case 'EDIT_TRANSCRIPT_EN':
      return { ...state, transcriptEn: action.text }
    case 'SET_TRANSCRIPT_LANG':
      return { ...state, transcriptLang: action.lang }
    case 'SET_SECTIONS':
      return { ...state, sections: action.sections }
    case 'EDIT_SECTION':
      return {
        ...state,
        sections: state.sections.map((s) =>
          s.id === action.id
            ? { ...s, contentEn: action.contentEn, contentMr: action.contentMr }
            : s,
        ),
      }
    case 'TOGGLE_REP':
      return {
        ...state,
        repertories: state.repertories.map((r) =>
          r.id === action.id ? { ...r, enabled: !r.enabled } : r,
        ),
      }
    case 'SET_PRIMARY':
      return { ...state, primaryId: action.id }
    case 'SET_CROSS':
      return { ...state, crossId: action.id }
    case 'SET_RUBRICS':
      return { ...state, rubrics: action.rubrics }
    case 'TOGGLE_RUBRIC':
      return {
        ...state,
        rubrics: state.rubrics.map((r) =>
          r.id === action.id ? { ...r, selected: !r.selected } : r,
        ),
      }
    case 'SET_INTENSITY':
      return {
        ...state,
        rubrics: state.rubrics.map((r) =>
          r.id === action.id ? { ...r, intensity: action.intensity } : r,
        ),
      }
    case 'SELECT_REMEDY':
      return { ...state, selectedRemedy: action.name }
    case 'SET_RX':
      return { ...state, ...action.patch }
    case 'MARK':
      return { ...state, completed: mark(state.completed, action.step) }
    case 'LOAD_SAMPLE':
      return {
        ...state,
        patient: samplePatient,
        recording: 'saved',
        elapsed: 312,
        transcriptMr: sampleTranscriptMr,
        transcriptEn: sampleTranscriptEn,
        sections: caseSections,
        repertories: seedRepertories.map((r) => ({
          ...r,
          enabled: r.id !== 'murphy' && r.id !== 'tpb',
        })),
        primaryId: 'synthesis',
        crossId: 'kent',
        rubrics: sampleRubrics,
        selectedRemedy: 'Phosphorus',
        prescription: samplePrescription.remedy,
        prescriptionMr: 'फॉस्फोरस २००',
        dose: samplePrescription.dose,
        doseMr: samplePrescription.doseMr,
        followupDate: samplePrescription.followupDate,
        notes: samplePrescription.notes,
        notesMr: samplePrescription.notesMr,
        completed: [...FLOW],
        sampleLoaded: true,
        step: state.step === 'welcome' ? 'dashboard' : state.step,
      }
    case 'RESET':
      return { ...initial, lang: state.lang, step: 'welcome' }
    default:
      return state
  }
}

const Ctx = createContext<{ state: State; dispatch: Dispatch<Action> } | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial)

  useEffect(() => {
    const apply = () => {
      const raw = window.location.hash.replace(/^#\/?/, '')
      const step = (raw || 'welcome') as StepId
      const valid: StepId[] = ['welcome', ...FLOW]
      if (valid.includes(step) && step !== state.step) {
        dispatch({ type: 'SET_STEP', step })
      }
    }
    window.addEventListener('hashchange', apply)
    apply()
    return () => window.removeEventListener('hashchange', apply)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const next = `#/${state.step}`
    if (window.location.hash !== next) {
      window.location.hash = next
    }
  }, [state.step])

  const value = useMemo(() => ({ state, dispatch }), [state])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('Store missing')
  return ctx
}

export function go(dispatch: Dispatch<Action>, step: StepId) {
  dispatch({ type: 'SET_STEP', step })
}

export function nextStep(current: StepId): StepId | null {
  const i = FLOW.indexOf(current)
  if (i < 0 || i === FLOW.length - 1) return null
  return FLOW[i + 1]
}

export function prevStep(current: StepId): StepId | null {
  const i = FLOW.indexOf(current)
  if (i <= 0) return null
  return FLOW[i - 1]
}

export function ensureCaseId(patient: Patient): Partial<Patient> {
  if (patient.id) return {}
  return {
    id: newCaseId(),
    createdAt: new Date().toISOString(),
  }
}
