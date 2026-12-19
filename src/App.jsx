import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn React",
      description: "Understand components and JSX",
    },
    {
      id: 2,
      title: "Practise Japanese",
      description: "Study N4 grammar",
    },
  ]);

  return (
    <div>
      <h1>TaskFlow</h1>
      <p>Your personal task manager</p>

      <TaskForm />

      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
