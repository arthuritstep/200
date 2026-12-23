export type Course = {
  id: number;
  title: string;
  description: string;
};

export const courses: Course[] = [
  { id: 1, title: "Основы React", description: "Компоненты, props и состояние." },
  { id: 2, title: "Django с нуля", description: "Модели, представления и шаблоны." },
  { id: 3, title: "Python для начинающих", description: "Синтаксис, функции и коллекции." },
  { id: 4, title: "Базы данных", description: "Таблицы, связи и SQL-запросы." },
];
