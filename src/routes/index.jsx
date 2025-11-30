import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/loguin/index.jsx";
import Cadastro from "../pages/cadastro/index.jsx";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
      </Routes>
    </BrowserRouter>
  );
}
