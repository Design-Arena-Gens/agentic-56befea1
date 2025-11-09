"use client"

import { useMemo, useState } from 'react'
import { VERBS, type Verb } from '@lib/data/verbs'
import { shuffleArray } from '@lib/utils/shuffle'
import { loadProgress, saveProgress } from '@lib/utils/storage'

const TENSES = [
  { id: 'present', label: 'Czas tera?niejszy' },
  { id: 'past', label: 'Czas przesz?y' },
] as const

type TenseId = typeof TENSES[number]['id']

export default function ConjugationPage() {
  const [tense, setTense] = useState<TenseId>('present')
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<string[]>(['', '', '', ''])
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState(() => loadProgress('verbs') ?? { correct: 0, total: 0 })

  const items: Verb[] = useMemo(() => shuffleArray(VERBS.slice(0)), [])
  const current = items[idx % items.length]

  function check() {
    const correctForms = tense === 'present' ? current.present : current.past
    const okCount = answers.filter((a, i) => a.trim().toLowerCase() === correctForms[i].toLowerCase()).length
    setChecked(true)
    const next = { correct: score.correct + okCount, total: score.total + correctForms.length }
    setScore(next)
    saveProgress('verbs', next)
  }

  function next() {
    setIdx(i => i + 1)
    setAnswers(['', '', '', ''])
    setChecked(false)
  }

  return (
    <div className="grid gap-6">
      <div className="container-card flex flex-wrap items-center gap-3">
        <div>
          <div className="text-xs text-slate-500">Czasownik</div>
          <div className="text-2xl font-semibold">{current.inf}</div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <select className="input" value={tense} onChange={e => setTense(e.target.value as TenseId)}>
            {TENSES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
          <span className="badge">Wynik: {score.correct}/{score.total}</span>
        </div>
      </div>

      <div className="container-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500">
              <th className="py-2 pr-4">Osoba</th>
              <th className="py-2">Forma</th>
            </tr>
          </thead>
          <tbody className="[&_tr]:border-t">
            {['ja', 'ty', 'on/ona', 'my'].map((p, i) => (
              <tr key={p}>
                <td className="py-3 pr-4 text-slate-600">{p}</td>
                <td className="py-3">
                  <input
                    className="input"
                    placeholder="Wpisz form?"
                    value={answers[i]}
                    onChange={e => {
                      const next = answers.slice();
                      next[i] = e.target.value;
                      setAnswers(next)
                    }}
                    disabled={checked}
                  />
                  {checked && (
                    <div className="mt-1 text-xs">
                      {(() => {
                        const correctForms = tense === 'present' ? current.present : current.past
                        const ok = answers[i].trim().toLowerCase() === correctForms[i].toLowerCase()
                        return (
                          <span className={ok ? 'text-green-700' : 'text-red-700'}>
                            {ok ? 'Dobrze' : `Poprawnie: ${correctForms[i]}`}
                          </span>
                        )
                      })()}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 flex gap-2">
          {!checked ? (
            <button className="btn btn-primary" onClick={check}>Sprawd?</button>
          ) : (
            <button className="btn btn-primary" onClick={next}>Nast?pny</button>
          )}
          <button className="btn btn-ghost" onClick={next}>Pomi?</button>
        </div>
      </div>
    </div>
  )
}
