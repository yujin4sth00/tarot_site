import CardBack from './CardBack'
import RevealedCard from './RevealedCard'

export default function CardDeck({ deck, revealedMap, onPick, variant }) {
  return (
    <div className={`card-deck variant-${variant}`}>
      {deck.map((card, index) => {
        const entry = revealedMap.get(card.id)
        return entry ? (
          <RevealedCard key={card.id} card={entry.card} orientation={entry.orientation} />
        ) : (
          <CardBack key={card.id} onClick={() => onPick(index)} />
        )
      })}
    </div>
  )
}
