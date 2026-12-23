export type Product = {
  id: number;
  name: string;
  price: number;
};

export const products: Product[] = [
  { id: 1, name: "Клавиатура", price: 12000 },
  { id: 2, name: "Мышь", price: 6000 },
  { id: 3, name: "Монитор", price: 85000 },
  { id: 4, name: "Наушники", price: 18000 },
  { id: 5, name: "Веб-камера", price: 15000 },
  { id: 6, name: "Флешка", price: 4000 },
];
