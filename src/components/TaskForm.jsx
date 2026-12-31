import { useState } from "react";

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title,
      description: "No description provided",
    };

    addTask(newTask);

    setTitle("");
  };


return (
  <form onSubmit={handleSubmit} className="w-full">
    <div className="mb-5">
      <h2 className="text-xl font-semibold text-white">Create a Task</h2>
      <p className="mt-1 text-sm text-slate-400">
        What would you like to accomplish today?
      </p>
    </div>

    <div className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        placeholder="Enter your task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
      />

      <button
        type="submit"
        className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition-all duration-200 hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/20 active:scale-95"
      >
        + Add Task
      </button>
    </div>
  </form>
);

}

export default TaskForm;