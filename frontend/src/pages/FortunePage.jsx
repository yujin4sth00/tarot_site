import Logo from '../components/Logo'
import CardDeck from '../components/reading/CardDeck'
import ResultKeywords from '../components/reading/ResultKeywords'
import { useCardDraw } from '../hooks/useCardDraw'

export default function FortunePage() {
  const { phase, deck, revealed, error, startDraw, proceedToResult, reset } = useCardDraw({
    count: 1,
    arcanaScope: 'MAJOR',
    drawMode: 'random',
  })

  const revealedMap = new Map(revealed.map((r) => [r.card.id, r]))

  return (
    <div className="fortune-page">
      <Logo />

      {phase === 'idle' && (
        <button type="button" className="start-draw" onClick={startDraw}>
          오늘의 운세 카드 뽑기
        </button>
      )}

      {error && <p className="error-text">{error}</p>}

      {phase === 'loading' && <p>카드를 준비하고 있어요...</p>}

      {phase === 'deck' && (
        <div className="deck-section">
          <CardDeck deck={deck} revealedMap={revealedMap} onPick={() => {}} variant="major" />
          <button type="button" className="start-draw" onClick={proceedToResult}>
            해석 보기
          </button>
        </div>
      )}

      {phase === 'result' && (
        <>
          <ResultKeywords drawnCards={revealed} />
          <button type="button" className="restart-button" onClick={reset}>
            다시 뽑기
          </button>
        </>
      )}
    </div>
  )
}
