import { useState } from 'react'
import Logo from '../components/Logo'
import QuestionInput from '../components/reading/QuestionInput'
import DrawOptions from '../components/reading/DrawOptions'
import CardDeck from '../components/reading/CardDeck'
import ResultKeywords from '../components/reading/ResultKeywords'
import { useCardDraw } from '../hooks/useCardDraw'

export default function TarotReadingPage() {
  const [question, setQuestion] = useState('')
  const [drawMode, setDrawMode] = useState('random')
  const [arcanaScope, setArcanaScope] = useState('MAJOR')
  const [count, setCount] = useState(3)

  const { phase, deck, revealed, error, startDraw, pickCard, proceedToResult, reset } =
    useCardDraw({ count, arcanaScope, drawMode })

  const showDrawOptions = question.trim().length > 0
  const revealedMap = new Map(revealed.map((r) => [r.card.id, r]))

  const handleRestart = () => {
    reset()
    setQuestion('')
  }

  return (
    <div className="reading-page">
      <Logo />

      <QuestionInput value={question} onChange={setQuestion} />

      {showDrawOptions && phase === 'idle' && (
        <DrawOptions
          drawMode={drawMode}
          setDrawMode={setDrawMode}
          arcanaScope={arcanaScope}
          setArcanaScope={setArcanaScope}
          count={count}
          setCount={setCount}
          onStart={startDraw}
        />
      )}

      {error && <p className="error-text">{error}</p>}

      {phase === 'loading' && <p>카드를 준비하고 있어요...</p>}

      {phase === 'deck' && (
        <div className="deck-section">
          <p>
            {revealed.length} / {count}장{' '}
            {drawMode === 'manual' ? '선택됨 — 카드를 클릭해서 뽑아주세요.' : '뽑혔어요.'}
          </p>
          <CardDeck
            deck={deck}
            revealedMap={revealedMap}
            onPick={pickCard}
            variant={arcanaScope === 'MAJOR' ? 'major' : 'all'}
          />
          {revealed.length >= count && (
            <button type="button" className="start-draw" onClick={proceedToResult}>
              해석 보기
            </button>
          )}
        </div>
      )}

      {phase === 'result' && (
        <>
          <ResultKeywords drawnCards={revealed} />
          <button type="button" className="restart-button" onClick={handleRestart}>
            다시 하기
          </button>
        </>
      )}
    </div>
  )
}
