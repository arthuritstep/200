import { useState } from "react";
import { students } from "./data";

export default function App() {
  const [query, setQuery] = useState("");
  const [sorted, setSorted] = useState(false);

  const found = students.filter((student) =>
    student.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  const visible = sorted ? [...found].sort((a, b) => b.score - a.score) : found;

  return (
    <div className="container">
      <h1>Студенты</h1>
      <div className="card row">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Поиск по имени"
        />
        <button onClick={() => setSorted(!sorted)}>
          {sorted ? "Обычный порядок" : "Сортировать по баллу"}
        </button>
      </div>
      {visible.map((student) => (
        <div key={student.name} className="card row">
          <b>{student.name}</b>
          <span>{student.group}</span>
          <span>{student.score.toFixed(1)}</span>
        </div>
      ))}
      {visible.length === 0 && <p>Ничего не найдено</p>}
    </div>
  );
}
