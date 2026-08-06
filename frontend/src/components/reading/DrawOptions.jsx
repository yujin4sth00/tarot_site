export default function DrawOptions({
  drawMode,
  setDrawMode,
  arcanaScope,
  setArcanaScope,
  count,
  setCount,
  onStart,
}) {
  return (
    <div className="draw-options">
      <div className="option-group">
        <span className="option-label">뽑는 방식</span>
        <label>
          <input
            type="radio"
            name="drawMode"
            checked={drawMode === 'random'}
            onChange={() => setDrawMode('random')}
          />
          랜덤 뽑기
        </label>
        <label>
          <input
            type="radio"
            name="drawMode"
            checked={drawMode === 'manual'}
            onChange={() => setDrawMode('manual')}
          />
          직접 뽑기
        </label>
      </div>

      <div className="option-group">
        <span className="option-label">카드 범위</span>
        <label>
          <input
            type="radio"
            name="arcanaScope"
            checked={arcanaScope === 'MAJOR'}
            onChange={() => setArcanaScope('MAJOR')}
          />
          메이저만
        </label>
        <label>
          <input
            type="radio"
            name="arcanaScope"
            checked={arcanaScope === 'ALL'}
            onChange={() => setArcanaScope('ALL')}
          />
          메이저 + 마이너
        </label>
      </div>

      <div className="option-group">
        <span className="option-label">카드 개수</span>
        {[3, 5, 10].map((n) => (
          <label key={n}>
            <input
              type="radio"
              name="count"
              checked={count === n}
              onChange={() => setCount(n)}
            />
            {n}장
          </label>
        ))}
      </div>

      <button type="button" className="start-draw" onClick={onStart}>
        카드 뽑기 시작
      </button>
    </div>
  )
}
