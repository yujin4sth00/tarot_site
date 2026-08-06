import { resolveImageUrl } from '../../api/cardApi'

export default function RevealedCard({ card, orientation }) {
  return (
    <div className={`revealed-card${orientation === 'REVERSED' ? ' is-reversed' : ''}`}>
      <img src={resolveImageUrl(card.imageUrl)} alt={card.nameKo} />
    </div>
  )
}
