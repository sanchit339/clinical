export type Lang = 'en' | 'mr'

export type StepId =
  | 'welcome'
  | 'dashboard'
  | 'recording'
  | 'transcript'
  | 'structuring'
  | 'repertories'
  | 'crossref'
  | 'conversion'
  | 'suggestions'
  | 'repertorization'
  | 'analysis'
  | 'casesheet'

export type Sex = 'Female' | 'Male' | 'Other'
export type RecordingStatus = 'idle' | 'live' | 'paused' | 'saved'
export type Intensity = 1 | 2 | 3 | 4

export interface Patient {
  id: string
  name: string
  age: string
  sex: Sex
  phone: string
  occupation: string
  city: string
  consent: boolean
  consentAt: string
  createdAt: string
}

export interface CaseSection {
  id: string
  titleEn: string
  titleMr: string
  contentEn: string
  contentMr: string
  confidence: number
}

export interface Repertory {
  id: string
  name: string
  author: string
  edition: string
  rubricCount: string
  licensed: boolean
  enabled: boolean
  optional?: boolean
  noteEn: string
  noteMr: string
}

export interface RubricRow {
  id: string
  phraseEn: string
  phraseMr: string
  primaryRubric: string
  crossRubric: string
  chapter: string
  confidence: number
  selected: boolean
  intensity: Intensity
  suggested?: boolean
}

export interface RemedyHit {
  name: string
  abbr: string
  score: number
  coverage: number
  grades: Array<Intensity | 0>
  keynotes: string[]
  keynotesMr: string[]
  mm: string
  mmMr: string
  differentiation: string
  differentiationMr: string
  related: string[]
  followup: string[]
  followupMr: string[]
}

export interface PastCase {
  id: string
  patient: string
  complaint: string
  complaintMr: string
  remedy: string
  outcome: string
  outcomeMr: string
  date: string
}

export interface ClinicCase {
  id: string
  name: string
  age: string
  sex: Sex
  complaint: string
  complaintMr: string
  status: 'Draft' | 'In repertory' | 'Prescribed' | 'Follow-up'
  statusMr: string
  time: string
}
