export type Todo = {
  id: number;
  title: string;
  done: boolean;
};

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="card row">
      <label>
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />{" "}
        <span className={todo.done ? "done" : ""}>{todo.title}</span>
      </label>
      <button onClick={() => onDelete(todo.id)}>Удалить</button>
    </div>
  );
}
