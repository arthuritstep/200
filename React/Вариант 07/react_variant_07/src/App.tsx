import { useEffect, useState } from "react";
import UserCard, { User } from "./components/UserCard";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`код ${response.status}`);
        return response.json();
      })
      .then((data: User[]) => setUsers(data))
      .catch((reason: Error) => setError(reason.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <h1>Пользователи</h1>
      {loading && <p>Загрузка...</p>}
      {error && <p className="error">Ошибка загрузки: {error}</p>}
      <div className="grid">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
