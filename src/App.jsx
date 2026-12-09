// Componentes de React Router para habilitar la navegación por rutas en la app
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
// Barra de navegación común en todas las vistas
import Navbar from './components/Navbar';
// Vistas requeridas por la actividad
import Home from './pages/Home';
import Posts from './pages/Posts';
import UserDetail from './pages/UserDetail';
import Users from './pages/Users';
// Estilos generales de la aplicación
import './App.css';

// Componente raíz que define la estructura general y las rutas de la aplicación
export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Barra de navegación visible en todas las páginas */}
        <Navbar />

        {/* Contenedor principal donde se renderiza la vista activa según la URL */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/posts" element={<Posts />} />
            {/* Redirige cualquier ruta desconocida hacia Inicio para evitar pantallas rotas */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}