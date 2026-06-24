import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Inicio from "./pages/Inicio";
import Usuarios from "./pages/Usuarios";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/inicio" element={<Inicio />} />
      <Route path="/usuarios" element={<Usuarios />} />
    </Routes>
  );
}

export default App;