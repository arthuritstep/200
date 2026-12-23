import Card from "./components/Card";
import Header from "./components/Header";
import { ThemeProvider } from "./context/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <div className="container">
        <Header />
        <Card title="Карточка 1" text="Эта карточка меняет цвет вместе с темой." />
        <Card title="Карточка 2" text="Выбранная тема сохраняется после перезагрузки." />
      </div>
    </ThemeProvider>
  );
}
