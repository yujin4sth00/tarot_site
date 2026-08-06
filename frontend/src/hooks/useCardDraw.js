import { useCallback, useState } from 'react'
import { mockCards } from '../data/mockCards'

// TODO: 5단계(기능 구현)에서 백엔드 카드 뽑기 API 호출로 교체 예정.
// 지금은 mockCards를 사용한 프론트 구조/흐름 검증용 로직입니다.
export function useCardDraw({ count, arcanaScope, drawMode }) {
  const [phase, setPhase] = useState('idle') // idle | selecting | result
  const [pool, setPool] = useState([])
  const [drawnCards, setDrawnCards] = useState([])

  const randomOrientation = () => (Math.random() < 0.5 ? 'UPRIGHT' : 'REVERSED')

  const startDraw = useCallback(() => {
    const scoped = mockCards.filter((card) =>
      arcanaScope === 'MAJOR' ? card.arcana === 'MAJOR' : true,
    )
    const shuffled = [...scoped].sort(() => Math.random() - 0.5)

    if (drawMode === 'random') {
      const picked = shuffled.slice(0, count).map((card) => ({
        card,
        orientation: randomOrientation(),
      }))
      setDrawnCards(picked)
      setPhase('result')
    } else {
      setPool(shuffled)
      setDrawnCards([])
      setPhase('selecting')
    }
  }, [count, arcanaScope, drawMode])

  const pickCard = useCallback(
    (index) => {
      if (phase !== 'selecting') return
      if (drawnCards.length >= count) return

      const card = pool[index]
      if (!card) return
      if (drawnCards.some((d) => d.card.id === card.id)) return

      const next = [...drawnCards, { card, orientation: randomOrientation() }]
      setDrawnCards(next)

      if (next.length >= count) {
        setPhase('result')
      }
    },
    [phase, pool, drawnCards, count],
  )

  const reset = useCallback(() => {
    setPhase('idle')
    setPool([])
    setDrawnCards([])
  }, [])

  return { phase, pool, drawnCards, startDraw, pickCard, reset }
}
