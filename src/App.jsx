import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
function App() {
  const [filter, setFilter] = useState("all");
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

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") {
      return true;
    } else if (filter === "completed") {
      return task.completed;
    } else if (filter === "pending") {
      return !task.completed;
    }
  });

  const completedCount = tasks.filter((task) => task.completed).length;

  const pendingCount = tasks.filter((task) => !task.completed).length;

  // Optional: Function to wipe all saved tasks completely
  // const clearAllTasks = () => {
  //   localStorage.removeItem("tasks");
  //   setTasks([]);
  // };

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
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="mx-auto max-w-6xl px-5 py-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold tracking-tight">
            Task<span className="text-violet-500">Flow</span>
          </h1>
          <p className="mt-2 text-slate-400">
            Organize your work. Own your day.
          </p>
        </motion.header>

        {/* Statistics */}
        <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Total Tasks</p>
            <h2 className="mt-2 text-3xl font-bold">{tasks.length}</h2>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Completed</p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-400">
              {completedCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Pending</p>
            <h2 className="mt-2 text-3xl font-bold text-violet-400">
              {pendingCount}
            </h2>
          </div>
        </section>

        {/* Task Form */}
        <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <TaskForm addTask={addTask} />
        </section>

        {/* Task List */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <TaskList
            tasks={filteredTasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            filter={filter}
            setFilter={setFilter}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
