import { Link, useParams } from "react-router-dom";
import { courses } from "../data";
import NotFound from "./NotFound";

export default function Course() {
  const { id } = useParams();
  const course = courses.find((item) => String(item.id) === id);

  if (!course) return <NotFound />;

  return (
    <>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <Link to="/courses">Назад к курсам</Link>
    </>
  );
}
