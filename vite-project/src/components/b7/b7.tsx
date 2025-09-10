import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CustomLink from "./CustomLink";
import HomePage from "./HomePage";
import NotFound from "./NotFound";

function B7() {
  return (
    <Router>
      <CustomLink />
      <Routes>
        <Route path="/home-page" element={<HomePage />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default B7;
