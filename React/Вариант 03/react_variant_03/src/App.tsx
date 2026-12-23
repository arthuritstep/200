import { useState } from "react";
import ProductCard from "./components/ProductCard";
import { Product, products } from "./data";

export default function App() {
  const [cart, setCart] = useState<Product[]>([]);
  const total = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <div className="container">
      <header className="card row">
        <span>Товаров в корзине: {cart.length}</span>
        <b>Сумма: {total} ₸</b>
        <button onClick={() => setCart([])}>Очистить корзину</button>
      </header>
      <div className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            onAdd={() => setCart((items) => [...items, product])}
          />
        ))}
      </div>
    </div>
  );
}
