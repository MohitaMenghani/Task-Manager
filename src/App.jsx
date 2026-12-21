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
  const addTask = (newTask) => {
    setTasks((currentTasks) => [
      ...currentTasks, // It should preserve all existing tasks.. It should add the new task at the end.
      newTask,
    ]);
  };
  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };
  return (
    <div>
      <h1>TaskFlow</h1>
      <p>Your personal task manager</p>

      <TaskForm addTask={addTask} />

      <TaskList tasks={tasks} deleteTask={deleteTask} />
    </div>
  );
}

export default App;
