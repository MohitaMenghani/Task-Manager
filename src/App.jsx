import TaskForm from "./components/TaskForm";


function App() {
  return (
    <div>
      <h1>TaskFlow</h1>
      <p>Your personal task manager</p>

      <TaskForm />

      <h2>My Tasks</h2>
      <p>No tasks yet. Start by adding one!</p>
    </div>
  );
}

export default App;
