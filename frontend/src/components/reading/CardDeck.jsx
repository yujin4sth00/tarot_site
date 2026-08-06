import CardBack from './CardBack'

export default function CardDeck({ pool, pickedIds, onPick }) {
  return (
    <div className="card-deck">
      {pool.map((card, index) => (
        <CardBack
          key={card.id}
          picked={pickedIds.includes(card.id)}
          onClick={() => onPick(index)}
        />
      ))}
    </div>
  )
}
