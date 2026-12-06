import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Expense from "./pages/Expense";
import Home from "./pages/Home";
import Student from "./pages/Student";
import Todo from "./pages/Todo";

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/expense">Expense</Link>
        <Link to="/student">Student</Link>
        <Link to="/todo">Todo</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/expense" element={<Expense />} />
        <Route path="/student" element={<Student />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </BrowserRouter>
  );
}