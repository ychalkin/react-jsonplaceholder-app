// Hooks de React para manejar estados y cargar datos al cambiar el id del usuario
import { useEffect, useState } from 'react';
// Link para regresar y useParams para leer el parámetro dinámico :id de la ruta
import { Link, useParams } from 'react-router-dom';
// Funciones del servicio de API para obtener publicaciones y usuarios
import { getPosts, getUsers } from '../services/api';

// Vista de Detalle por Usuario: filtra publicaciones por userId y muestra mensaje si no hay
export default function UserDetail() {
    // Obtiene el :id desde la URL (por ejemplo, /users/1 -> id = "1")
    const { id } = useParams();
    const userId = Number(id);

    // Estados para guardar el usuario seleccionado, sus publicaciones, carga y error
    const [user, setUser] = useState(null);
    const [userPosts, setUserPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let isMounted = true;

        async function loadUserDetail() {
            try {
                setLoading(true);
                setError('');

                // Obtiene usuarios y publicaciones en paralelo para identificar al usuario y filtrar sus posts
                const [usersData, postsData] = await Promise.all([getUsers(), getPosts()]);

                if (!isMounted) return;

                // Busca el usuario correspondiente al id de la ruta
                const foundUser = usersData.find((item) => item.id === userId) || null;
                setUser(foundUser);

                // Filtra únicamente las publicaciones que pertenecen a este usuario
                const filteredPosts = postsData.filter((post) => post.userId === userId);
                setUserPosts(filteredPosts);
            } catch (err) {
                if (isMounted) {
                    setError(err.message || 'No se pudieron cargar las publicaciones del usuario.');
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadUserDetail();

        return () => {
            isMounted = false;
        };
    }, [userId]);

    return (
        <section className="page user-detail-page">
            {/* Enlace para volver al listado de usuarios */}
            <div className="page-header">
                <Link to="/users" className="btn btn-secondary">
                    ← Volver a Usuarios
                </Link>
            </div>

            {/* Estado de carga */}
            {loading && <p className="status-message">Cargando detalle del usuario...</p>}

            {/* Estado de error */}
            {!loading && error && <p className="status-message status-error">{error}</p>}

            {/* Contenido una vez cargados los datos */}
            {!loading && !error && (
                <>
                    <h1>{user ? `Publicaciones de ${user.name}` : `Usuario #${id}`}</h1>

                    {/* Muestra información básica del usuario si existe */}
                    {user && (
                        <div className="user-summary">
                            <p>
                                <strong>Correo:</strong> {user.email}
                            </p>
                            <p>
                                <strong>Empresa:</strong> {user.company?.name || 'Sin empresa'}
                            </p>
                        </div>
                    )}

                    {/* Mensaje amigable si el usuario no tiene publicaciones */}
                    {userPosts.length === 0 ? (
                        <div className="empty-state">
                            <p className="status-message">
                                Este usuario aún no tiene publicaciones disponibles para mostrar.
                            </p>
                        </div>
                    ) : (
                        <div className="posts-list">
                            {userPosts.map((post) => (
                                <article key={post.id} className="card post-card">
                                    <h2>{post.title}</h2>
                                    <p>{post.body}</p>
                                </article>
                            ))}
                        </div>
                    )}
                </>
            )}
        </section>
    );
}