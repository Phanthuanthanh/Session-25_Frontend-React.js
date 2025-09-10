import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ListUser from "./ListUser";
import UserDetail from "./UserDetail";

function B8() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ListUser />} />
        <Route path="/user/:id" element={<UserDetail />} />
      </Routes>
    </Router>
  );
}

export default B8;
