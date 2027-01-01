function TaskList({ tasks, deleteTask, toggleTask, filter, setFilter }) {
  
return (
  <div className="w-full">
    {/* Header */}
    <div className="mb-6">
      <h2 className="text-xl font-semibold text-white">My Tasks</h2>
      <p className="mt-1 text-sm text-slate-400">
        Manage your daily activities
      </p>
    </div>

    {/* Filter buttons */}
    <div className="mb-6 flex flex-wrap gap-2">
      {["all", "pending", "completed"].map((item) => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-all duration-200 ${
            filter === item
              ? "bg-violet-600 text-white shadow-lg shadow-violet-500/20"
              : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>

    {/* Task cards */}
    <div className="space-y-3">
      {tasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center">
          <p className="text-lg font-medium text-slate-300">No tasks found</p>
          <p className="mt-2 text-sm text-slate-500">
            Try another filter or add a new task.
          </p>
        </div>
      ) : (
        tasks.map((task) => (
          <div
            key={task.id}
            className="group flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-800/50 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-slate-800 sm:flex-row sm:items-center sm:justify-between"
          >
            {/* Task information */}
            <div className="min-w-0">
              <h3
                className={`break-words text-base font-semibold ${
                  task.completed ? "text-slate-500 line-through" : "text-white"
                }`}
              >
                {task.title}
              </h3>

              <p className="mt-1 text-sm text-slate-400">{task.description}</p>

              <span
                className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                  task.completed
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-amber-500/10 text-amber-400"
                }`}
              >
                {task.completed ? "Completed" : "Pending"}
              </span>
            </div>

            {/* Action buttons */}
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => toggleTask(task.id)}
                className="rounded-lg bg-violet-600/15 px-3 py-2 text-sm font-medium text-violet-400 transition-colors hover:bg-violet-600 hover:text-white"
              >
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                className="rounded-lg bg-red-500/10 px-3 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-500 hover:text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  </div>
);

}

export default TaskList;
