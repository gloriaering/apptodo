import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  // ambil todos dari backend
  useEffect(() => {
    fetch("http://localhost:5000/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  // tambah todo ke backend
  const addTodo = () => {
    if (!newTodo.trim()) return;
    fetch("http://localhost:5000/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTodo }),
    })
      .then((res) => res.json())
      .then((data) => {
        setTodos([...todos, data]); // push data baru dari backend
        setNewTodo("");
      });
  };

  // toggle selesai/belum
  const toggleTodo = (id, done) => {
    fetch(`http://localhost:5000/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: !done }),
    })
      .then(() => {
        setTodos(
          todos.map((todo) =>
            todo.id === id ? { ...todo, done: !done } : todo
          )
        );
      });
  };

  // hapus todo
  const deleteTodo = (id) => {
    fetch(`http://localhost:5000/todos/${id}`, {
      method: "DELETE",
    }).then(() => {
      setTodos(todos.filter((todo) => todo.id !== id));
    });
  };

  return (
    <div className="app-container">
      <h1 className="title">📝 Todo List</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Tulis kegiatan kamu..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button onClick={addTodo}>Tambah</button>
      </div>

      <ul className="todo-list">
        {todos.length === 0 && <p className="empty">Belum ada kegiatan</p>}
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? "done" : ""}>
            <span onClick={() => toggleTodo(todo.id, todo.done)}>
              {todo.title}
            </span>
            <div className="actions">
              <button onClick={() => toggleTodo(todo.id, todo.done)}>
                {todo.done ? "↩️" : "✅"}
              </button>
              <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
