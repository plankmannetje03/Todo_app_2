import Todolist from "./components/Todolist";
import AddTodo from "./components/AddTodo";

function App() {
  return (
    <div style={{ width: "400px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>Todo App</h1>
      <AddTodo />
      <Todolist />
    </div>
  );
}

export default App;
