"use client"

import { useEffect, useMemo, useState } from 'react'
import { type VocabEntry, VOCABULARY } from '@lib/data/vocabulary'
import { shuffleArray } from '@lib/utils/shuffle'
import { loadProgress, saveProgress } from '@lib/utils/storage'

const MODES = [
  { id: 'is-pl', label: 'Islandzki ? Polski' },
  { id: 'pl-is', label: 'Polski ? Islandzki' },
]

type ModeId = 'is-pl' | 'pl-is'

type AnswerMode = 'type' | 'choice'

export default function QuizPage() {
  const [mode, setMode] = useState<ModeId>('is-pl')
  const [answerMode, setAnswerMode] = useState<AnswerMode>('type')
  const [questionIdx, setQuestionIdx] = useState(0)
  const [choices, setChoices] = useState<string[]>([])
  const [input, setInput] = useState('')
  const [result, setResult] = useState<null | 'ok' | 'bad'>(null)
  const [score, setScore] = useState({ correct: 0, total: 0 })

  const items: VocabEntry[] = useMemo(() => shuffleArray(VOCABULARY.slice(0)), [])

  const current = items[questionIdx % items.length]
  const question = mode === 'is-pl' ? current.is : current.pl
  const answer = mode === 'is-pl' ? current.pl : current.is

  useEffect(() => {
    const p = loadProgress('vocab')
    if (p) setScore(p)
  }, [])

  useEffect(() => {
    if (answerMode === 'choice') {
      const pool = shuffleArray(items.map(it => (mode === 'is-pl' ? it.pl : it.is)))
      const opts = [answer, ...pool.filter(o => o !== answer).slice(0, 3)]
      setChoices(shuffleArray(opts))
    }
  }, [answerMode, questionIdx, mode])

  function submitTyped() {
    const normalized = input.trim().toLowerCase()
    const ok = normalized === answer.toLowerCase()
    setResult(ok ? 'ok' : 'bad')
    const next = { correct: score.correct + (ok ? 1 : 0), total: score.total + 1 }
    setScore(next)
    saveProgress('vocab', next)
  }

  function submitChoice(choice: string) {
    const ok = choice === answer
    setResult(ok ? 'ok' : 'bad')
    const next = { correct: score.correct + (ok ? 1 : 0), total: score.total + 1 }
    setScore(next)
    saveProgress('vocab', next)
  }

  function nextQuestion() {
    setQuestionIdx(i => i + 1)
    setInput('')
    setResult(null)
  }

  return (
    <div className="grid gap-6">
      <div className="container-card flex flex-wrap items-center gap-3">
        <label className="text-sm">Kierunek:</label>
        <div className="flex gap-2">
          {MODES.map(m => (
            <button key={m.id} className={`btn ${mode === m.id ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setMode(m.id as ModeId)}>
              {m.label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2 text-sm">
          <span className="badge">Wynik: {score.correct}/{score.total}</span>
          <select className="input max-w-52" value={answerMode} onChange={e => setAnswerMode(e.target.value as AnswerMode)}>
            <option value="type">Wpisywanie</option>
            <option value="choice">Wyb?r odpowiedzi</option>
          </select>
        </div>
      </div>

      <div className="container-card">
        <div className="text-slate-500 text-xs mb-2">S?owo/zwrot:</div>
        <div className="text-3xl font-semibold mb-6">{question}</div>

        {answerMode === 'type' ? (
          <div className="grid gap-3">
            <input
              className="input"
              placeholder="Twoja odpowied?"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && submitTyped()}
            />
            <div className="flex gap-2">
              <button className="btn btn-primary" onClick={submitTyped}>Sprawd?</button>
              <button className="btn btn-ghost" onClick={nextQuestion}>Pomi?</button>
            </div>
          </div>
        ) : (
          <div className="grid gap-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {choices.map(c => (
                <button key={c} className="btn btn-ghost justify-start" onClick={() => submitChoice(c)}>{c}</button>
              ))}
            </div>
            <button className="btn btn-ghost" onClick={nextQuestion}>Nast?pne</button>
          </div>
        )}

        {result && (
          <div className={`mt-6 rounded-md border p-4 ${result === 'ok' ? 'border-green-200 bg-green-50 text-green-700' : 'border-red-200 bg-red-50 text-red-700'}`}>
            {result === 'ok' ? 'Dobrze!' : (
              <div>
                <div>Niepoprawnie.</div>
                <div className="text-sm opacity-80">Poprawna odpowied?: <span className="font-medium">{answer}</span></div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
