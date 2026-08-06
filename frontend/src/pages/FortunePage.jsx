import Logo from '../components/Logo'
import ResultKeywords from '../components/reading/ResultKeywords'
import { useCardDraw } from '../hooks/useCardDraw'

export default function FortunePage() {
  const { phase, drawnCards, startDraw, reset } = useCardDraw({
    count: 1,
    arcanaScope: 'MAJOR',
    drawMode: 'random',
  })

  return (
    <div className="fortune-page">
      <Logo />

      {phase !== 'result' && (
        <button type="button" className="start-draw" onClick={startDraw}>
          오늘의 운세 카드 뽑기
        </button>
      )}

      {phase === 'result' && (
        <>
          <ResultKeywords drawnCards={drawnCards} />
          <button type="button" className="restart-button" onClick={reset}>
            다시 뽑기
          </button>
        </>
      )}
    </div>
  )
}
