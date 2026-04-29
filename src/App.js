import { useState } from 'react';
import './App.css';

function App() {

  const [input, setInput] = useState('');
  const[tasks, setTasks] = useState([]);

  function addingTask(){
    if (input.trim() === '')
      return;

    setTasks(tasks.concat(input.trim()));
    setInput('');
  }

  function deletingTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index);

    setTasks(newTasks);
}


  return (
    <div className="container">
      <h1>To-Do List</h1>

      <input type = "text" value = {input} onChange ={e => setInput(e.target.value)} placeholder = "Add a new task"/>

      <button onClick = {addingTask}>Add Task</button>

      <ul>
        {tasks.map((task, i) => (
          <li key = {i}>  
            {task}

            <button onClick={() => deletingTask(i)}>Delete</button>

          </li>
        ))}
      </ul>


    </div>
  );
}

export default App;