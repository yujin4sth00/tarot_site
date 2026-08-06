export default function CardBack({ picked, onClick, disabled }) {
  return (
    <button
      type="button"
      className={`card-back${picked ? ' is-picked' : ''}`}
      onClick={onClick}
      disabled={disabled || picked}
      aria-label="타로 카드"
    >
      TAROT
    </button>
  )
}
