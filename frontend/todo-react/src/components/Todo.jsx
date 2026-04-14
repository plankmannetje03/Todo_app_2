export default function Todo({ todo }) {

  function toggleStatus() {
    const newStatus = todo.status === "todo" ? "done" : "todo";

    fetch("http://localhost:8080/api/editTodo.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: todo.id,
        status: newStatus
      })
    }).then(() => {
      window.location.reload();
    });
  }

  return (
    <div 
      onClick={toggleStatus}
      style={{
        padding: "10px",
        margin: "5px 0",
        background: todo.status === "done" ? "#c8ffc8" : "#ffe4e4",
        cursor: "pointer"
      }}
    >
      {todo.text}
    </div>
  );
}
