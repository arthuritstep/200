import { useState } from "react";

type CounterProps = {
  step: number;
};

export default function Counter({ step }: CounterProps) {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <p>Шаг: {step}</p>
      <p className="value" style={{ color: count > 10 ? "green" : "black" }}>
        {count}
      </p>
      <button onClick={() => setCount((value) => value + step)}>+{step}</button>{" "}
      <button onClick={() => setCount((value) => Math.max(0, value - 1))}>−1</button>{" "}
      <button onClick={() => setCount(0)}>Сброс</button>
    </div>
  );
}
