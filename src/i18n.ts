import type { Lang, StepId } from './types'

export const STEPS: {
  id: StepId
  n: string
  en: string
  mr: string
  hintEn: string
  hintMr: string
}[] = [
  {
    id: 'dashboard',
    n: '00',
    en: 'Clinic board',
    mr: 'क्लिनिक बोर्ड',
    hintEn: 'Today’s cases and AI memory',
    hintMr: 'आजचे केसेस आणि AI मेमरी',
  },
  {
    id: 'recording',
    n: '01',
    en: 'Case recording',
    mr: 'केस रेकॉर्डिंग',
    hintEn: 'Consent, video, audio',
    hintMr: 'संमती, व्हिडिओ, ऑडिओ',
  },
  {
    id: 'transcript',
    n: '02',
    en: 'Speech to text',
    mr: 'स्पीच टू टेक्स्ट',
    hintEn: 'Marathi · Hindi · English',
    hintMr: 'मराठी · हिंदी · इंग्रजी',
  },
  {
    id: 'structuring',
    n: '03',
    en: 'Case structuring',
    mr: 'केस स्ट्रक्चरिंग',
    hintEn: 'Chief complaint to concomitants',
    hintMr: 'मुख्य तक्रार ते सहलक्षणे',
  },
  {
    id: 'repertories',
    n: '04',
    en: 'Repertory library',
    mr: 'रेपर्टरी लायब्ररी',
    hintEn: 'Licensed databases',
    hintMr: 'परवानाधारक डेटाबेस',
  },
  {
    id: 'crossref',
    n: '05',
    en: 'Primary & cross-ref',
    mr: 'प्राथमिक व क्रॉस-रेफ',
    hintEn: 'Two books, one picture',
    hintMr: 'दोन पुस्तके, एक चित्र',
  },
  {
    id: 'conversion',
    n: '06',
    en: 'Rubric conversion',
    mr: 'रुब्रिक रूपांतर',
    hintEn: 'Patient language → rubric',
    hintMr: 'रुग्णाची भाषा → रुब्रिक',
  },
  {
    id: 'suggestions',
    n: '07',
    en: 'Rubric suggestions',
    mr: 'रुब्रिक सूचना',
    hintEn: 'Accept, edit, grade',
    hintMr: 'स्वीकार, संपादन, ग्रेड',
  },
  {
    id: 'repertorization',
    n: '08',
    en: 'Repertorization',
    mr: 'रेपर्टोरायझेशन',
    hintEn: 'Score, grade, graph',
    hintMr: 'स्कोर, ग्रेड, आलेख',
  },
  {
    id: 'analysis',
    n: '09',
    en: 'Remedy analysis',
    mr: 'रेमेडी विश्लेषण',
    hintEn: 'Materia medica & follow-up',
    hintMr: 'मटेरिया मेडिका व फॉलो-अप',
  },
  {
    id: 'casesheet',
    n: '10',
    en: 'Final case sheet',
    mr: 'अंतिम केस शीट',
    hintEn: 'One-click PDF',
    hintMr: 'एक क्लिक PDF',
  },
]

const copy = {
  brand: { en: 'Similia', mr: 'सिमिलिया' },
  tag: {
    en: 'AI case taking · repertorization · similimum',
    mr: 'AI केस टेकिंग · रेपर्टोरायझेशन · सिमिलिमम',
  },
  prototype: { en: 'Interactive prototype', mr: 'इंटरॅक्टिव्ह प्रोटोटाइप' },
  demo: { en: 'Demo clinic', mr: 'डेमो क्लिनिक' },
  doctor: { en: 'Dr. A. Joshi, BHMS', mr: 'डॉ. ए. जोशी, BHMS' },
  loadSample: { en: 'Load sample case', mr: 'नमुना केस लोड करा' },
  reset: { en: 'Reset prototype', mr: 'प्रोटोटाइप रीसेट' },
  next: { en: 'Next', mr: 'पुढे' },
  back: { en: 'Back', mr: 'मागे' },
  save: { en: 'Saved locally', mr: 'स्थानिकरित्या जतन' },
  ai: { en: 'AI', mr: 'AI' },
  edit: { en: 'Edit', mr: 'संपादन' },
  done: { en: 'Done', mr: 'पूर्ण' },
  consent: { en: 'Consent captured', mr: 'संमती नोंदली' },
  noBackend: {
    en: 'Frontend-only showcase. No backend. Sample data is fictional.',
    mr: 'फक्त फ्रंटएंड डेमो. बॅकएंड नाही. नमुना डेटा काल्पनिक आहे.',
  },
  license: {
    en: 'Synthesis, Kent, BBCR and others may be copyrighted. Production needs a licence or official digital database.',
    mr: 'Synthesis, Kent, BBCR इ. कॉपीराइटखाली असू शकतात. उत्पादनासाठी परवाना किंवा अधिकृत डिजिटल डेटाबेस हवा.',
  },
} as const

export type CopyKey = keyof typeof copy

export function tx(lang: Lang, key: CopyKey): string {
  return copy[key][lang]
}

export function stepMeta(id: StepId) {
  return STEPS.find((s) => s.id === id)
}
