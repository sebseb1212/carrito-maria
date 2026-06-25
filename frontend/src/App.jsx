import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Inicio from "./pages/Inicio";
import Usuarios from "./pages/Usuarios";
import Tienda from "./pages/Tienda";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/inicio" element={<Inicio />} />
      <Route path="/usuarios" element={<Usuarios />} />
      <Route path="/tienda" element={<Tienda />} />
    </Routes>
  );
}

export default App;