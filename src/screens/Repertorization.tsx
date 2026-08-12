import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { remedies } from '../data'
import { go, useApp } from '../store'
import { Badge, Button, Card, SectionHead } from '../components/ui'

export function Repertorization() {
  const { state, dispatch } = useApp()
  const { lang, rubrics, selectedRemedy } = state
  const cols = rubrics.filter((r) => r.selected).slice(0, 8)
  const chart = remedies.map((r) => ({ name: r.abbr, score: r.score, full: r.name }))

  return (
    <div className="mx-auto max-w-6xl fade-up">
      <SectionHead
        kicker="08"
        title={lang === 'mr' ? 'रेपर्टोरायझेशन' : 'Repertorization'}
        sub={
          lang === 'mr'
            ? 'निवडलेल्या रुब्रिक्सवरून स्कोर, ग्रेड, कव्हरेज — आलेख व तक्ता. क्लिक करून विश्लेषण उघडा.'
            : 'Score, grade and coverage from the selected rubrics. Click a remedy to open analysis.'
        }
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-2">
          <p className="mb-3 text-sm font-semibold">{lang === 'mr' ? 'रेमेडी स्कोर' : 'Remedy score'}</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chart} layout="vertical" margin={{ left: 8, right: 8 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={52} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value) => [value ?? 0, 'score']}
                  labelFormatter={(label) => {
                    const row = chart.find((c) => c.name === label)
                    return row?.full ?? String(label)
                  }}
                />
                <Bar dataKey="score" fill="#2c6a4f" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="overflow-x-auto lg:col-span-3">
          <table className="min-w-full text-left text-xs">
            <thead>
              <tr className="border-b border-line bg-paper">
                <th className="px-3 py-3 font-semibold">Rx</th>
                <th className="px-3 py-3 font-semibold">Σ</th>
                {cols.map((c) => (
                  <th key={c.id} className="max-w-[88px] px-2 py-3 font-medium text-mute">
                    {c.primaryRubric.split('–')[1] ?? c.chapter}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {remedies.map((rx) => (
                <tr
                  key={rx.name}
                  className={`cursor-pointer border-b border-line last:border-0 hover:bg-leaf/40 ${
                    selectedRemedy === rx.name ? 'bg-leaf/70' : ''
                  }`}
                  onClick={() => dispatch({ type: 'SELECT_REMEDY', name: rx.name })}
                >
                  <td className="px-3 py-2.5 font-semibold">{rx.abbr}</td>
                  <td className="px-3 py-2.5">
                    <Badge tone="ink">{rx.score}</Badge>
                  </td>
                  {cols.map((c, i) => {
                    const g = rx.grades[i] ?? 0
                    return (
                      <td key={c.id} className="px-2 py-2.5 text-center">
                        {g ? (
                          <span className={`grade-${g} inline-flex h-6 w-6 items-center justify-center rounded-md font-bold`}>
                            {g}
                          </span>
                        ) : (
                          <span className="text-line">·</span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <p className="text-sm text-mute">
          {lang === 'mr' ? 'सर्वोच्च' : 'Leading'} ·{' '}
          <span className="font-semibold text-ink">Phosphorus 24</span> · coverage 8/10
        </p>
        <Button
          onClick={() => {
            dispatch({ type: 'MARK', step: 'repertorization' })
            go(dispatch, 'analysis')
          }}
        >
          {lang === 'mr' ? 'रेमेडी विश्लेषण' : 'Open remedy analysis'}
        </Button>
      </div>
    </div>
  )
}
