import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home"; // Visão Geral
import Sidebar from "../components/Sidebar";
import Configuracoes from "./Configuracoes";
import Irrigacao from "./Irrigacao";
export default function Dashboard() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "2rem" }}>
        <Routes>
          {/* Redireciona /dashboard para /dashboard/inicio */}
          <Route path="/" element={<Navigate to="inicio" replace />} />
          <Route path="inicio" element={<Home />} />
          <Route path="configuracoes" element={<Configuracoes />} />
          <Route path="irrigacao" element={<Irrigacao />} />
        </Routes>
      </div>
    </div>
  );
}
