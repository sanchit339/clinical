import { useEffect, useRef, useState } from 'react'
import { Check, Mic, Pause, Square, Video } from 'lucide-react'
import { consentText, sampleTranscriptEn, sampleTranscriptMr } from '../data'
import { ensureCaseId, go, useApp } from '../store'
import { AiChip, Badge, Button, Card, Field, SectionHead, cn, inputClass } from '../components/ui'

function formatTime(s: number) {
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

export function Recording() {
  const { state, dispatch } = useApp()
  const { lang, patient, recording, elapsed } = state
  const [consentOpen, setConsentOpen] = useState(false)
  const [camError, setCamError] = useState('')
  const [hasStream, setHasStream] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    if (recording !== 'live') return
    const id = window.setInterval(() => dispatch({ type: 'TICK' }), 1000)
    return () => window.clearInterval(id)
  }, [recording, dispatch])

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop())
    }
  }, [])

  async function startCam() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setHasStream(true)
      setCamError('')
    } catch {
      setCamError(lang === 'mr' ? 'कॅमेरा उपलब्ध नाही — डेमो मोड' : 'Camera unavailable — demo mode')
    }
  }

  function stopCam() {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    setHasStream(false)
    if (videoRef.current) videoRef.current.srcObject = null
  }

  function startRec() {
    if (!patient.consent) {
      setConsentOpen(true)
      return
    }
    dispatch({ type: 'PATCH_PATIENT', patch: ensureCaseId(patient) })
    dispatch({ type: 'SET_RECORDING', status: 'live' })
    void startCam()
  }

  function saveRec() {
    dispatch({ type: 'SET_RECORDING', status: 'saved' })
    dispatch({ type: 'MARK', step: 'recording' })
    stopCam()
  }

  const stamp = patient.createdAt
    ? new Date(patient.createdAt).toLocaleString(lang === 'mr' ? 'mr-IN' : 'en-IN')
    : lang === 'mr'
      ? 'रेकॉर्ड सुरू होताच जतन होईल'
      : 'Saved the moment recording starts'

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <SectionHead
        kicker="01"
        title={lang === 'mr' ? 'रुग्ण केस रेकॉर्डिंग' : 'Patient case recording'}
        sub={
          lang === 'mr'
            ? 'संमती, ओळख आणि सल्ला — तारीख, वेळ व केस क्रमांक आपोआप जतन.'
            : 'Consent, identity and the consult. Date, time and case id write themselves.'
        }
        right={<AiChip label={lang === 'mr' ? 'ऑटो-सेव्ह' : 'Auto-save'} />}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-2">
          <p className="mb-4 text-sm font-semibold">{lang === 'mr' ? 'रुग्ण तपशील' : 'Patient details'}</p>
          <div className="grid gap-3">
            <Field label={lang === 'mr' ? 'पूर्ण नाव' : 'Full name'}>
              <input
                className={inputClass}
                value={patient.name}
                placeholder="Priya Anil Deshmukh"
                onChange={(e) => dispatch({ type: 'PATCH_PATIENT', patch: { name: e.target.value } })}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label={lang === 'mr' ? 'वय' : 'Age'}>
                <input
                  className={inputClass}
                  value={patient.age}
                  placeholder="34"
                  onChange={(e) => dispatch({ type: 'PATCH_PATIENT', patch: { age: e.target.value } })}
                />
              </Field>
              <Field label={lang === 'mr' ? 'लिंग' : 'Sex'}>
                <select
                  className={inputClass}
                  value={patient.sex}
                  onChange={(e) =>
                    dispatch({ type: 'SET_SEX', sex: e.target.value as typeof patient.sex })
                  }
                >
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </Field>
            </div>
            <Field label={lang === 'mr' ? 'दूरध्वनी' : 'Phone'}>
              <input
                className={inputClass}
                value={patient.phone}
                placeholder="+91"
                onChange={(e) => dispatch({ type: 'PATCH_PATIENT', patch: { phone: e.target.value } })}
              />
            </Field>
            <Field label={lang === 'mr' ? 'व्यवसाय' : 'Occupation'}>
              <input
                className={inputClass}
                value={patient.occupation}
                placeholder={lang === 'mr' ? 'शिक्षिका' : 'School teacher'}
                onChange={(e) =>
                  dispatch({ type: 'PATCH_PATIENT', patch: { occupation: e.target.value } })
                }
              />
            </Field>
            <Field label={lang === 'mr' ? 'शहर' : 'City'}>
              <input
                className={inputClass}
                value={patient.city}
                placeholder="Pune"
                onChange={(e) => dispatch({ type: 'PATCH_PATIENT', patch: { city: e.target.value } })}
              />
            </Field>
            <div className="rounded-xl bg-paper px-3 py-3 text-xs text-mute">
              <p>
                {lang === 'mr' ? 'केस क्रमांक' : 'Case id'} ·{' '}
                <span className="font-semibold text-ink">{patient.id || '—'}</span>
              </p>
              <p className="mt-1">
                {lang === 'mr' ? 'तारीख / वेळ' : 'Date / time'} · {stamp}
              </p>
            </div>
            <button
              onClick={() => setConsentOpen(true)}
              className={cn(
                'flex items-center justify-between rounded-xl border px-3 py-3 text-left text-sm',
                patient.consent ? 'border-sage/40 bg-leaf/60' : 'border-line bg-card',
              )}
            >
              <span>
                <span className="block font-semibold">
                  {lang === 'mr' ? 'रुग्ण संमती' : 'Patient consent'}
                </span>
                <span className="text-xs text-mute">
                  {patient.consent
                    ? lang === 'mr'
                      ? 'ऑडिओ + व्हिडिओ मान्य'
                      : 'Audio + video granted'
                    : lang === 'mr'
                      ? 'रेकॉर्डिंगपूर्वी आवश्यक'
                      : 'Required before recording'}
                </span>
              </span>
              {patient.consent ? <Check className="h-4 w-4 text-sage" /> : <Badge>Pending</Badge>}
            </button>
          </div>
        </Card>

        <div className="space-y-4 lg:col-span-3">
          <Card className="overflow-hidden">
            <div className="relative aspect-video bg-ink">
              <video ref={videoRef} muted playsInline className="h-full w-full object-cover" />
              {!hasStream && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-paper/70">
                  <Video className="mb-3 h-10 w-10" />
                  <p className="text-sm">
                    {camError ||
                      (lang === 'mr'
                        ? 'व्हिडिओ प्रिव्ह्यू — रेकॉर्ड दाबा'
                        : 'Video preview — press record')}
                  </p>
                </div>
              )}
              {recording === 'live' && (
                <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-coral px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  <span className="relative flex h-2 w-2">
                    <span className="pulse-ring absolute inset-0 rounded-full bg-white" />
                    <span className="relative h-2 w-2 rounded-full bg-white" />
                  </span>
                  Rec {formatTime(elapsed)}
                </span>
              )}
            </div>
            <div className="flex items-end justify-between gap-4 px-5 py-4">
              <div className="flex h-12 flex-1 items-end gap-1">
                {Array.from({ length: 28 }).map((_, i) => (
                  <span
                    key={i}
                    className="wave-bar w-1.5 rounded-full bg-sage/80"
                    style={{
                      height: recording === 'live' ? `${18 + ((i * 37) % 28)}px` : '8px',
                      animationDelay: `${i * 0.05}s`,
                      animationPlayState: recording === 'live' ? 'running' : 'paused',
                    }}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                {recording === 'live' ? (
                  <>
                    <Button
                      variant="line"
                      onClick={() =>
                        dispatch({
                          type: 'SET_RECORDING',
                          status: 'paused',
                        })
                      }
                    >
                      <Pause className="h-4 w-4" />
                    </Button>
                    <Button variant="danger" onClick={saveRec}>
                      <Square className="h-3.5 w-3.5" />
                      {lang === 'mr' ? 'थांबवा' : 'Stop'}
                    </Button>
                  </>
                ) : (
                  <Button variant="danger" onClick={startRec}>
                    <Mic className="h-4 w-4" />
                    {recording === 'paused'
                      ? lang === 'mr'
                        ? 'पुन्हा सुरू'
                        : 'Resume'
                      : lang === 'mr'
                        ? 'रेकॉर्ड'
                        : 'Record'}
                  </Button>
                )}
              </div>
            </div>
          </Card>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="line"
              onClick={() => {
                dispatch({ type: 'LOAD_SAMPLE' })
                go(dispatch, 'transcript')
              }}
            >
              {lang === 'mr' ? 'नमुना सल्ला वापरा' : 'Use sample consult'}
            </Button>
            <Button
              disabled={recording !== 'saved' && !state.sampleLoaded}
              onClick={() => {
                if (!state.transcriptMr) {
                  dispatch({
                    type: 'SET_TRANSCRIPT',
                    mr: sampleTranscriptMr,
                    en: sampleTranscriptEn,
                  })
                }
                dispatch({ type: 'MARK', step: 'recording' })
                go(dispatch, 'transcript')
              }}
            >
              {lang === 'mr' ? 'ट्रान्सक्रिप्ट तयार करा' : 'Generate transcript'}
            </Button>
            {recording === 'saved' ? (
              <Badge tone="sage">{lang === 'mr' ? 'रेकॉर्डिंग जतन' : 'Recording saved'}</Badge>
            ) : null}
          </div>
        </div>
      </div>

      {consentOpen ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/40 p-4">
          <Card className="max-w-lg p-6">
            <p className="display text-2xl">{lang === 'mr' ? 'संमती पत्र' : 'Consent'}</p>
            <p className="mt-3 text-sm leading-relaxed text-mute">{consentText[lang]}</p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="line" onClick={() => setConsentOpen(false)}>
                {lang === 'mr' ? 'रद्द' : 'Cancel'}
              </Button>
              <Button
                onClick={() => {
                  dispatch({
                    type: 'PATCH_PATIENT',
                    patch: {
                      ...ensureCaseId(patient),
                      consent: true,
                      consentAt: new Date().toISOString(),
                    },
                  })
                  setConsentOpen(false)
                }}
              >
                {lang === 'mr' ? 'मी मान्य करते / करतो' : 'I consent'}
              </Button>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  )
}
