import { FormEvent, useState } from "react";
import TodoItem, { Todo } from "./components/TodoItem";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  function addTodo(event: FormEvent) {
    event.preventDefault();
    const title = text.trim();
    if (!title) return;
    setTodos([...todos, { id: Date.now(), title, done: false }]);
    setText("");
  }

  function toggleTodo(id: number) {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    );
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  const left = todos.filter((todo) => !todo.done).length;

  return (
    <div className="container">
      <h1>Список дел</h1>
      <form onSubmit={addTodo} className="card">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Новая задача"
        />{" "}
        <button type="submit">Добавить</button>
      </form>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
      ))}
      <p>Осталось задач: {left}</p>
    </div>
  );
}
