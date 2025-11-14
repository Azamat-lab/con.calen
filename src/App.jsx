import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Calculator from "./components/Calculator.jsx";
import Calendar from "./components/Calendar.jsx";
import TodoApp from "./components/Todo.jsx";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Navbar />
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Calculator />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/Todo" element={<TodoApp />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
