import { BrowserRouter, Routes, Route } from "react-router-dom";
import CategoryPage from "./pages/CategoryPage";
import MealsPage from "./pages/MealsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CategoryPage />} />
        <Route path="/meals/:category" element={<MealsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
