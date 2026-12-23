import { useTheme } from "../context/ThemeContext";

type CardProps = {
  title: string;
  text: string;
};

export default function Card({ title, text }: CardProps) {
  const { theme } = useTheme();

  return (
    <div className={`theme-card theme-card-${theme}`}>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
