type ProductCardProps = {
  name: string;
  price: number;
  onAdd: () => void;
};

export default function ProductCard({ name, price, onAdd }: ProductCardProps) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{price} ₸</p>
      <button onClick={onAdd}>В корзину</button>
    </div>
  );
}
