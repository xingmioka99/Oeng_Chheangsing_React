import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [list, setList] = useState(["Eat", "Sleep", "Code"])
  const deleteTask = (index) => {
    setList (list.filter((_, i) => i !==index))
  }
  return(
    <ul>
      {list.map((task, index) => (
        <li key = {index}>
          {task}
          <button onClick={() => deleteTask(index)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}

export default App
