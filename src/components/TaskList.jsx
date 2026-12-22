function TaskList({ tasks, deleteTask, toggleTask }) {
  return (
    <div>
      <h2>My Tasks</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3
            style={{
              textDecoration: task.completed ? "line-through" : "none",
            }}
          >
            {task.title}
          </h3>
          <p>{task.description}</p>
          <p>{task.completed ? "Completed" : "Pending"}</p>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
          <button onClick={() => toggleTask(task.id)}>
            {task.completed ? "Mark Pending" : "Mark Completed"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
