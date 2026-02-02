import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import TodoItem from "./TodoItem";

function App() {
  const [tasks, setTasks] = useState([
    "Learn React",
    "Practice Components",
    "Build Todo App"
  ]);

  // function to delete a task
  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div>
      <h1>My Todo List</h1>
      <ul>
        {tasks.map((task, index) => (
          <TodoItem
            key={index}
            text={task}
            onRemove={() => deleteTask(index)}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
