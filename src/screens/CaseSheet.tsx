import { Download, Printer } from 'lucide-react'
import { remedies, samplePrescription } from '../data'
import { useApp } from '../store'
import { Badge, Button, Card, Field, SectionHead, inputClass } from '../components/ui'

export function CaseSheet() {
  const { state, dispatch } = useApp()
  const { lang, patient, sections, rubrics, selectedRemedy, prescription, dose, followupDate, notes, doseMr, notesMr } =
    state
  const rx = remedies.find((r) => r.name === selectedRemedy) ?? remedies[0]
  const chosen = rubrics.filter((r) => r.selected)

  function exportPdf() {
    dispatch({ type: 'MARK', step: 'casesheet' })
    window.print()
  }

  function downloadHtml() {
    const html = document.getElementById('case-print')?.innerHTML ?? ''
    const blob = new Blob(
      [
        `<!doctype html><html><head><meta charset="utf-8"><title>${patient.id} case sheet</title>
        <style>body{font-family:Georgia,serif;padding:40px;color:#15241d;max-width:800px;margin:auto}h1{font-weight:500}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #ddd;padding:6px;text-align:left;font-size:13px}</style>
        </head><body>${html}</body></html>`,
      ],
      { type: 'text/html' },
    )
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${patient.id || 'similia'}-case-sheet.html`
    a.click()
  }

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <div className="no-print">
        <SectionHead
          kicker="10"
          title={lang === 'mr' ? 'अंतिम केस शीट' : 'Final case sheet'}
          sub={
            lang === 'mr'
              ? 'पूर्ण केस, रुब्रिक्स, चार्ट, विश्लेषण, प्रिस्क्रिप्शन व फॉलो-अप — एका क्लिकमध्ये PDF.'
              : 'Full case, rubrics, ranking, analysis, prescription and follow-up — one click to print / PDF.'
          }
          right={
            <div className="flex gap-2">
              <Button variant="line" onClick={downloadHtml}>
                <Download className="h-4 w-4" />
                HTML
              </Button>
              <Button variant="ink" onClick={exportPdf}>
                <Printer className="h-4 w-4" />
                PDF
              </Button>
            </div>
          }
        />

        <div className="mb-6 grid gap-3 md:grid-cols-3">
          <Field label={lang === 'mr' ? 'औषध' : 'Prescription'}>
            <input
              className={inputClass}
              value={prescription || samplePrescription.remedy}
              onChange={(e) => dispatch({ type: 'SET_RX', patch: { prescription: e.target.value } })}
            />
          </Field>
          <Field label={lang === 'mr' ? 'डोस' : 'Dose'}>
            <input
              className={inputClass}
              value={dose || samplePrescription.dose}
              onChange={(e) => dispatch({ type: 'SET_RX', patch: { dose: e.target.value } })}
            />
          </Field>
          <Field label={lang === 'mr' ? 'फॉलो-अप तारीख' : 'Follow-up date'}>
            <input
              type="date"
              className={inputClass}
              value={followupDate || samplePrescription.followupDate}
              onChange={(e) => dispatch({ type: 'SET_RX', patch: { followupDate: e.target.value } })}
            />
          </Field>
        </div>
      </div>

      <Card className="print-sheet p-8 md:p-12">
        <div id="case-print">
          <div className="mb-8 flex items-start justify-between border-b border-line pb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Similia</p>
              <h2 className="display mt-1 text-4xl">
                {lang === 'mr' ? 'केस शीट' : 'Case sheet'}
              </h2>
              <p className="mt-2 text-sm text-mute">Dr. A. Joshi, BHMS · Kothrud, Pune</p>
            </div>
            <div className="text-right text-sm">
              <p className="font-semibold">{patient.id || 'SIM-DRAFT'}</p>
              <p className="text-mute">
                {patient.createdAt
                  ? new Date(patient.createdAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN')
                  : '12 Aug 2026'}
              </p>
              {patient.consent ? (
                <Badge tone="sage">{lang === 'mr' ? 'संमती' : 'Consent on file'}</Badge>
              ) : null}
            </div>
          </div>

          <div className="mb-6 grid gap-2 text-sm md:grid-cols-2">
            <p>
              <span className="text-mute">{lang === 'mr' ? 'रुग्ण' : 'Patient'} · </span>
              {patient.name || '—'}, {patient.age}
              {patient.sex?.[0]} · {patient.occupation}
            </p>
            <p>
              <span className="text-mute">{lang === 'mr' ? 'संपर्क' : 'Contact'} · </span>
              {patient.phone} · {patient.city}
            </p>
          </div>

          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-mute">
            {lang === 'mr' ? 'स्ट्रक्चर्ड केस' : 'Structured case'}
          </h3>
          <div className="mb-8 space-y-3">
            {sections
              .filter((s) => s.contentEn)
              .map((s) => (
                <div key={s.id}>
                  <p className="text-xs font-bold text-sage">{lang === 'mr' ? s.titleMr : s.titleEn}</p>
                  <p className="text-sm leading-6">{lang === 'mr' ? s.contentMr : s.contentEn}</p>
                </div>
              ))}
          </div>

          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-mute">
            {lang === 'mr' ? 'निवडलेली रुब्रिक्स' : 'Selected rubrics'}
          </h3>
          <table className="mb-8 w-full text-sm">
            <tbody>
              {chosen.map((r) => (
                <tr key={r.id} className="border-b border-line">
                  <td className="py-2">{r.primaryRubric}</td>
                  <td className="py-2 text-mute">{r.crossRubric}</td>
                  <td className="py-2 text-right">G{r.intensity}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-mute">
            {lang === 'mr' ? 'रेपर्टोरायझेशन' : 'Repertorization'}
          </h3>
          <div className="mb-8 flex flex-wrap gap-2">
            {remedies.slice(0, 5).map((r) => (
              <span key={r.name} className="rounded-full bg-paper px-3 py-1 text-xs font-semibold">
                {r.abbr} {r.score}
              </span>
            ))}
          </div>

          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-mute">
            {lang === 'mr' ? 'रेमेडी विश्लेषण' : 'Remedy analysis'}
          </h3>
          <p className="mb-6 text-sm leading-7">{lang === 'mr' ? rx.mmMr : rx.mm}</p>

          <div className="rounded-2xl bg-leaf/70 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-sage">
              {lang === 'mr' ? 'प्रिस्क्रिप्शन' : 'Prescription'}
            </p>
            <p className="display mt-1 text-3xl">{prescription || samplePrescription.remedy}</p>
            <p className="mt-2 text-sm">{lang === 'mr' ? doseMr || samplePrescription.doseMr : dose || samplePrescription.dose}</p>
            <p className="mt-3 text-sm leading-6">
              {lang === 'mr' ? notesMr || samplePrescription.notesMr : notes || samplePrescription.notes}
            </p>
            <p className="mt-3 text-sm font-semibold">
              {lang === 'mr' ? 'फॉलो-अप' : 'Follow-up'} ·{' '}
              {followupDate || samplePrescription.followupDate}
            </p>
          </div>

          <p className="mt-8 text-[11px] text-mute">
            {lang === 'mr'
              ? 'प्रोटोटाइप केस शीट. नमुना डेटा काल्पनिक. कॉपीराइट रेपर्टरी मजकूर समाविष्ट नाही.'
              : 'Prototype case sheet. Sample data is fictional. No copyrighted repertory text is reproduced in full.'}
          </p>
        </div>
      </Card>
    </div>
  )
}
