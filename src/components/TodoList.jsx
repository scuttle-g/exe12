import { useState } from "react";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const add = () => {
    if (!input.trim()) return;
    setTodos([...todos, input.trim()]);
    setInput("");
  };
  const remove = i => setTodos(todos.filter((_, idx) => idx !== i));

  return (
    <div className="card">
      <h3>4. Todo List</h3>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="New todo..." />
      <button onClick={add}>Add</button>
      <ul>
        {todos.map((t, i) => (
          <li key={i}>{t} <button onClick={() => remove(i)}>Delete</button></li>
        ))}
      </ul>
    </div>
  );
}
