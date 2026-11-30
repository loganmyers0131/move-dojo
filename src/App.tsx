import { useState } from 'react'
import { moves } from './data/loadMoves'
import { useQuiz } from './hooks/useQuiz'
import { FIELDS } from './engine/cards'
import { QUESTION_LABELS } from './engine/quiz'

function App() {
  const { current, move, result, fields, toggleField, submit, advance } = useQuiz(moves)
  const [answer, setAnswer] = useState('')

  const filter = (
    <fieldset>
      <legend>Card types to study</legend>
      {FIELDS.map((field) => (
        <label key={field} style={{ marginRight: '1rem' }}>
          <input type="checkbox" checked={fields.includes(field)} onChange={() => toggleField(field)}/>{' '}
          {QUESTION_LABELS[field]}
        </label>
      ))}
    </fieldset>
  )

  if (!current || !move) {
    return (
      <main>
        <h1>Move Dojo</h1>
        {filter}
        <p>
          {fields.length === 0 ? 'Select at least on card type' : 'All done! Come back later for more review.'}
        </p>
      </main>
    )
  }

  function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault()
    submit(answer)
    setAnswer('')
  }

  // when the quizzed field is name show the move input instead of the name
  return (
    <main>
      <h1>Move Dojo</h1>
      {filter}
      <p>
        {QUESTION_LABELS[current.field]} of <strong>{move.input}</strong>
        {current.field !== 'name' && move.name ? ` (${move.name})` : ''}
      </p>
      <small>Box {current.box}</small>

      {result ? (
        <div>
          <p>{result.correct ? 'Correct' : 'Incorrect'}</p>
          <p>Answer: {result.expected}</p>
          <button onClick={advance} autoFocus>Next</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            autoFocus
          />
          <button type="submit">Check</button>
        </form>
      )}
    </main>
  )
}

export default App
