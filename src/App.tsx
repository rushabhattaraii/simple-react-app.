import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Todo = { id: number; text: string; done: boolean }

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState('')

  function addTodo(e: FormEvent) {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    setTodos([...todos, { id: Date.now(), text: value, done: false }])
    setText('')
  }

  function toggle(id: number) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function remove(id: number) {
    setTodos(todos.filter((t) => t.id !== id))
  }

  const left = todos.filter((t) => !t.done).length

  return (
    <main className="app">
      <h1>To-do list</h1>
      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            <label className={t.done ? 'done' : ''}>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              {t.text}
            </label>
            <button onClick={() => remove(t.id)} aria-label={`Delete ${t.text}`}>
              ×
            </button>
          </li>
        ))}
      </ul>
      <p className="count">{left} item{left === 1 ? '' : 's'} left</p>
    </main>
  )
}
