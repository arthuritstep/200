import { ChangeEvent, FormEvent, useState } from "react";

type FormData = {
  name: string;
  email: string;
  password: string;
};

const emptyForm: FormData = { name: "", email: "", password: "" };

function validate(data: FormData) {
  const errors: string[] = [];
  if (!data.name.trim()) errors.push("Введите имя");
  if (!data.email.trim()) errors.push("Введите email");
  if (!data.password.trim()) errors.push("Введите пароль");
  else if (data.password.length < 6) errors.push("Пароль не короче 6 символов");
  return errors;
}

export default function App() {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<string[]>([]);
  const [user, setUser] = useState<FormData | null>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (found.length > 0) {
      setUser(null);
      return;
    }
    setUser(form);
    setForm(emptyForm);
  }

  return (
    <div className="container">
      <h1>Регистрация</h1>
      <form onSubmit={handleSubmit} className="card form" noValidate>
        <input name="name" placeholder="Имя" value={form.name} onChange={handleChange} />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Пароль"
          value={form.password}
          onChange={handleChange}
        />
        <button type="submit">Зарегистрироваться</button>
      </form>
      {errors.map((error) => (
        <p key={error} className="error">
          {error}
        </p>
      ))}
      {user && (
        <div className="card">
          <h2>Вы зарегистрированы</h2>
          <p>Имя: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
}
