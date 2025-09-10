import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Contact from "./Contact";

function B2() {
  return (
    <Router>
      <nav>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
      <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default B2;