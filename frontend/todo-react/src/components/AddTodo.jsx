import { useState } from "react";

export default function AddTodo() {
  const [text, setText] = useState("");

  function addTodo() {
    fetch("http://localhost:8080/api/AddTodo.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    }).then(() => {
      setText("");
      window.location.reload();
    });
  }

  return (
    <div>
      <input 
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Nieuwe todo..."
      />
      <button onClick={addTodo}>Add</button>
    </div>
  );
}
