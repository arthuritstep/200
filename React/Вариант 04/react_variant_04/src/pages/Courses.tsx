import { Link } from "react-router-dom";
import { courses } from "../data";

export default function Courses() {
  return (
    <>
      <h1>Курсы</h1>
      {courses.map((course) => (
        <div key={course.id} className="card">
          <Link to={`/courses/${course.id}`}>{course.title}</Link>
        </div>
      ))}
    </>
  );
}
