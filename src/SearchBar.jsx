import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault() // stop the page from reloading
    if (text.trim()) onSearch(text.trim())
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a city"
        aria-label="City"
      />
      <button type="submit">Search</button>
    </form>
  )
}
