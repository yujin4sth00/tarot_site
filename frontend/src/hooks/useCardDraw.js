import { useCallback, useState } from 'react'
import { fetchCards } from '../api/cardApi'

const randomOrientation = () => (Math.random() < 0.5 ? 'UPRIGHT' : 'REVERSED')

function shuffle(array) {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function useCardDraw({ count, arcanaScope, drawMode }) {
  const [phase, setPhase] = useState('idle') // idle | loading | deck | result
  const [deck, setDeck] = useState([])
  const [revealed, setRevealed] = useState([]) // [{ card, orientation }]
  const [error, setError] = useState(null)

  const startDraw = useCallback(async () => {
    setPhase('loading')
    setError(null)
    try {
      const cards = await fetchCards(arcanaScope)
      const shuffled = shuffle(cards)
      setDeck(shuffled)

      if (drawMode === 'random') {
        // 뽑힌 카드가 격자 안에서도 무작위 위치에 흩어지도록 인덱스를 무작위로 고른다.
        const positions = new Set()
        while (positions.size < Math.min(count, shuffled.length)) {
          positions.add(Math.floor(Math.random() * shuffled.length))
        }
        const picked = [...positions].map((i) => ({
          card: shuffled[i],
          orientation: randomOrientation(),
        }))
        setRevealed(picked)
      } else {
        setRevealed([])
      }
      setPhase('deck')
    } catch (err) {
      console.error(err)
      setError('카드를 불러오지 못했습니다. 백엔드 서버 상태를 확인해주세요.')
      setPhase('idle')
    }
  }, [count, arcanaScope, drawMode])

  const pickCard = useCallback(
    (index) => {
      if (phase !== 'deck' || drawMode !== 'manual') return
      if (revealed.length >= count) return

      const card = deck[index]
      if (!card) return
      if (revealed.some((r) => r.card.id === card.id)) return

      setRevealed((prev) => [...prev, { card, orientation: randomOrientation() }])
    },
    [phase, drawMode, deck, revealed, count],
  )

  const proceedToResult = useCallback(() => {
    if (revealed.length >= count) setPhase('result')
  }, [revealed, count])

  const reset = useCallback(() => {
    setPhase('idle')
    setDeck([])
    setRevealed([])
    setError(null)
  }, [])

  return { phase, deck, revealed, error, startDraw, pickCard, proceedToResult, reset }
}
