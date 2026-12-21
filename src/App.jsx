import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn React",
      description: "Understand components and JSX",
      completed: false,
    },
    {
      id: 2,
      title: "Practise Japanese",
      description: "Study N4 grammar",
      completed: false,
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

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === id) {
          return {
            ...task,
            completed: !task.completed,
          };
        }
        return task;
      }),
    );
  };
  return (
    <div>
      <h1>TaskFlow</h1>
      <p>Your personal task manager</p>

      <TaskForm addTask={addTask} />

      <TaskList tasks={tasks} deleteTask={deleteTask} toggleTask={toggleTask} />
    </div>
  );
}

export default App;
