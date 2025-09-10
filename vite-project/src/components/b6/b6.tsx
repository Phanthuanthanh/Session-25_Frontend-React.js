import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./Home";
import Product from "./Product";
import Detail from "./Detail";
import "./b6.css";

function B6() {
  return (
    <Router>
      <nav>
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>
        <NavLink to="/product" className={({ isActive }) => (isActive ? "active" : "")}>
          Product
        </NavLink>
        <NavLink to="/detail" className={({ isActive }) => (isActive ? "active" : "")}>
          Detail
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/detail" element={<Detail />} />
      </Routes>
    </Router>
  );
}

export default B6;
