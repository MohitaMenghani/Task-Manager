import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useState, useEffect } from "react";

function App() {
  // 1. Load saved tasks when the app starts
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    // If tasks exist in localStorage, convert the string back into an array
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }

    // Otherwise, use your default tasks on the very first visit
    return [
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
    ];
  });

  // 2. Save tasks to localStorage whenever `tasks` changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Optional: Function to wipe all saved tasks completely
  const clearAllTasks = () => {
    localStorage.removeItem("tasks");
    setTasks([]);
  };

  const addTask = (newTask) => {
    setTasks((currentTasks) => [...currentTasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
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
