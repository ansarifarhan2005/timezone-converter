import { useState } from 'react'
import './App.css'

function formatTime(date, timeZone) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(date)
}

function App() {
  const [localTime, setLocalTime] = useState('')

  const enteredDate = localTime ? new Date(localTime) : null
  const isValidDate = enteredDate && !Number.isNaN(enteredDate.getTime())

  return (
    <main>
      <h1>Timezone Converter</h1>
      <p>Enter your local date and time to see it in other time zones.</p>

      <label htmlFor="local-time">Your local date and time</label>
      <input
        id="local-time"
        type="datetime-local"
        value={localTime}
        onChange={(event) => setLocalTime(event.target.value)}
      />

      {isValidDate && (
        <section>
          <h2>Converted time</h2>
          <p>GMT: {formatTime(enteredDate, 'UTC')}</p>
          <p>Pacific Time: {formatTime(enteredDate, 'America/Los_Angeles')}</p>
        </section>
      )}
    </main>
  )
}

export default App
