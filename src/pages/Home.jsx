// Importa Link de React Router para navegar hacia las vistas principales
import { Link } from 'react-router-dom';

// Vista de Inicio: presentación limpia y accesos rápidos a Usuarios y Publicaciones
export default function Home() {
    return (
        <section className="page home-page">
            {/* Encabezado de bienvenida */}
            <div className="home-hero">
                <h1>Bienvenido a JSONPlaceholder App</h1>
                <p className="home-subtitle">
                    Explora usuarios, consulta sus publicaciones y gestiona posts con React.js y React Router.
                </p>

                {/* Botones o enlaces directos hacia Usuarios y Publicaciones */}
                <div className="home-actions">
                    <Link to="/users" className="btn btn-primary">
                        Ver Usuarios
                    </Link>
                    <Link to="/posts" className="btn btn-secondary">
                        Ver Publicaciones
                    </Link>
                </div>
            </div>

            {/* Tarjetas informativas breves para mantener la vista ordenada */}
            <div className="home-cards">
                <article className="card">
                    <h2>Usuarios</h2>
                    <p>Consulta nombre, correo y empresa desde GET /users y entra al detalle de cada usuario.</p>
                </article>
                <article className="card">
                    <h2>Publicaciones</h2>
                    <p>Lista publicaciones desde GET /posts, crea nuevas, edita existentes o elimina las que no necesites.</p>
                </article>
            </div>
        </section>
    );
}