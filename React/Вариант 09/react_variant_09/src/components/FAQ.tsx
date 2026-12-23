import { useState } from "react";

const questions = [
  { id: 1, question: "Что такое React?", answer: "Библиотека для создания интерфейсов." },
  { id: 2, question: "Что такое компонент?", answer: "Независимая часть интерфейса." },
  { id: 3, question: "Что такое props?", answer: "Данные, которые родитель передаёт компоненту." },
  { id: 4, question: "Что такое state?", answer: "Внутренние данные компонента." },
  { id: 5, question: "Зачем нужен key?", answer: "Чтобы React различал элементы списка." },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <>
      {questions.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="card">
            <button className="question" onClick={() => setOpenId(isOpen ? null : item.id)}>
              <span>{item.question}</span>
              <span>{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && <p>{item.answer}</p>}
          </div>
        );
      })}
    </>
  );
}
