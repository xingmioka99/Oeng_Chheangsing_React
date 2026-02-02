import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [list, setList] = useState(["Task 1"])
  const [input, setInput] = useState("")
  const addTask = () => {
    setList([...list, input])
  }
  return (
    <div>
      <input onChange={(i) => setInput(i.target.value)}></input>
      <button onClick={addTask}>Add</button>
      <ul>
        {list.map((task, index) => (
          <li key = {index}>{task}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
