import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={`header header-${theme}`}>
      <h1>{theme === "light" ? "Светлая тема" : "Тёмная тема"}</h1>
      <button onClick={toggleTheme}>Переключить тему</button>
    </header>
  );
}
