// Hooks de React para manejar el estado y el ciclo de vida al cargar datos
import { useEffect, useState } from 'react';
// Link para navegar hacia el detalle de publicaciones de cada usuario
import { Link } from 'react-router-dom';
// Función del servicio de API que obtiene los usuarios desde JSONPlaceholder
import { getUsers } from '../services/api';

// Vista de Usuarios: consume GET /users y muestra nombre, correo, empresa y enlace a sus posts
export default function Users() {
    // Estado para almacenar la lista de usuarios
    const [users, setUsers] = useState([]);
    // Estado para indicar si los datos se están cargando
    const [loading, setLoading] = useState(true);
    // Estado para guardar algún mensaje de error si falla la petición
    const [error, setError] = useState('');

    // Se ejecuta al montar el componente para consultar la API una sola vez
    useEffect(() => {
        let isMounted = true; // Evita actualizar estado si el componente se desmonta rápido

        async function loadUsers() {
            try {
                setLoading(true);
                setError('');
                const data = await getUsers();

                if (isMounted) {
                    setUsers(data);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message || 'Ocurrió un error al cargar los usuarios.');
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadUsers();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section className="page users-page">
            <h1>Usuarios</h1>

            {/* Mensaje mientras se cargan los datos */}
            {loading && <p className="status-message">Cargando usuarios...</p>}

            {/* Mensaje si ocurre un error en la petición */}
            {!loading && error && <p className="status-message status-error">{error}</p>}

            {/* Mensaje claro cuando no hay usuarios disponibles */}
            {!loading && !error && users.length === 0 && (
                <p className="status-message">No hay usuarios disponibles en este momento.</p>
            )}

            {/* Listado de usuarios cuando ya llegaron los datos */}
            {!loading && !error && users.length > 0 && (
                <div className="users-grid">
                    {users.map((user) => (
                        <article key={user.id} className="card user-card">
                            <h2>{user.name}</h2>
                            <p>
                                <strong>Correo:</strong> {user.email}
                            </p>
                            <p>
                                <strong>Empresa:</strong> {user.company?.name || 'Sin empresa'}
                            </p>

                            {/* Botón/enlace para ver las publicaciones filtradas de este usuario */}
                            <Link to={`/users/${user.id}`} className="btn btn-primary">
                                Ver publicaciones del usuario
                            </Link>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}