import Counter from "./components/Counter";

export default function App() {
  return (
    <div className="container">
      <h1>Кликер</h1>
      <Counter step={1} />
      <Counter step={5} />
    </div>
  );
}
