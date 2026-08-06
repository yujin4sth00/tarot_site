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

  const { phase, pool, drawnCards, startDraw, pickCard, reset } = useCardDraw({
    count,
    arcanaScope,
    drawMode,
  })

  const showDrawOptions = question.trim().length > 0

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

      {phase === 'selecting' && (
        <div className="selecting-section">
          <p>
            {drawnCards.length} / {count}장 선택됨 — 카드를 클릭해서 뽑아주세요.
          </p>
          <CardDeck
            pool={pool}
            pickedIds={drawnCards.map((d) => d.card.id)}
            onPick={pickCard}
          />
        </div>
      )}

      {phase === 'result' && (
        <>
          <ResultKeywords drawnCards={drawnCards} />
          <button type="button" className="restart-button" onClick={handleRestart}>
            다시 하기
          </button>
        </>
      )}
    </div>
  )
}
