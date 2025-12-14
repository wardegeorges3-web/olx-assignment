import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PostAd from "./pages/PostAd";
import NotFound from "./pages/NotFound";
import "./styles/variables.css";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/post-ad" element={<PostAd />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
