import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Contacts from "./pages/Contacts";
import Course from "./pages/Course";
import Courses from "./pages/Courses";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <nav className="card">
          <Link to="/">Главная</Link>
          <Link to="/courses">Курсы</Link>
          <Link to="/contacts">Контакты</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<Course />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
