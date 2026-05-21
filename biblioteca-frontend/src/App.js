import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Pesquisa from "./pages/Pesquisa";
import Lancamentos from "./pages/Lancamentos";
import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Pesquisa />} />
        <Route path="/lancamentos" element={<Lancamentos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
