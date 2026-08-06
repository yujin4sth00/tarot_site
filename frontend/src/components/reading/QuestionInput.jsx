export default function QuestionInput({ value, onChange }) {
  return (
    <div className="question-input">
      <div className="chat-bubble">궁금한 것을 편하게 물어보세요.</div>
      <textarea
        className="question-textarea"
        placeholder="예: 요즘 만나는 사람과의 관계가 어떻게 될까요?"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
      />
    </div>
  )
}
