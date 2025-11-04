// Importando arquivos que vão gerenciar a navegação da aplicação.
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// Importando os componetes e páginas que serão usados como telas.
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";
import Irrigacao from "./pages/Irrigacao";
import Animais from "./pages/Animais";
import Comedouros from "./pages/Comedouros";
import Reservatorio from "./pages/Reservatorios";

// Função principal da aplicação.
export default function App() {
  return (
    // Defenindo rotas que o React Router irá usar para navegar entre páginas.
    <Routes>
      {/*Rota inicial, mostra a tela de login. */}
      <Route path="/" element={<Login />} />
      {/*Rota para dashboard */}
      <Route path="/dashboard/*" element={<Dashboard />} />
      <Route path="/dashboard/login" element={<Login />} />
      {/*Rota para a tela de irrigação dentro do dashboard. */}
      <Route path="/dashboard/irrigacao" element={<Irrigacao />} />
      {/*Rota para a tela de animais. */}
      <Route path="/dashboard/animais" element={<Animais />} />
      {/*Rota para a tela de comedouros.  */}
      <Route path="/dashboard/comedouros" element={<Comedouros />} />
      <Route path="/dashboard/reservatorio" element={<Reservatorio />} />
    </Routes>
  );
}
