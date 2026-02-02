import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const tasks = ["Learn JSX", "Create Components", "Master State", "add"];
  return (
    <div>
      <h1>My Task List</h1>
      <ul>
        <p>Total tasks are: {tasks.length}</p>
      </ul>
    </div>
  );
} 

export default App
