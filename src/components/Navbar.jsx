// Importa Link de React Router para navegar entre rutas sin recargar la página
import { Link } from 'react-router-dom';

// Componente reutilizable de navegación principal
export default function Navbar() {
    return (
        <nav className="navbar">
            {/* Marca o título de la aplicación */}
            <div className="navbar-brand">JSONPlaceholder App</div>

            {/* Enlaces a las vistas principales requeridas */}
            <ul className="navbar-links">
                <li>
                    <Link to="/">Inicio</Link>
                </li>
                <li>
                    <Link to="/users">Usuarios</Link>
                </li>
                <li>
                    <Link to="/posts">Publicaciones</Link>
                </li>
            </ul>
        </nav>
    );
}