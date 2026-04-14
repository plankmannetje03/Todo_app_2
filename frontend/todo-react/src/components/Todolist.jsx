import { useEffect, useState } from "react";
import Todo from "./Todo";

export default function Todolist() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/getTodos.php")
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  return (
    <div>
      <h2>Todos</h2>
      {todos.map(todo => (
        <Todo key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
