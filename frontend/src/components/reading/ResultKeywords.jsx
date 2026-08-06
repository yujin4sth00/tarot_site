export default function ResultKeywords({ drawnCards }) {
  return (
    <div className="result-keywords">
      <h2>결과</h2>
      <ol>
        {drawnCards.map(({ card, orientation }, index) => {
          const keywords =
            orientation === 'UPRIGHT' ? card.keywords.upright : card.keywords.reversed
          return (
            <li key={`${card.id}-${index}`}>
              <div className="result-card-name">
                {index + 1}. {card.nameKo} (
                {orientation === 'UPRIGHT' ? '정방향' : '역방향'})
              </div>
              <div className="result-card-keywords">{keywords.join(', ')}</div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
