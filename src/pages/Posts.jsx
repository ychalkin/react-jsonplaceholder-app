// Hooks de React para manejar el estado de publicaciones, carga, edición y mensajes
import { useEffect, useState } from 'react';
// Componente reutilizable de formulario para crear y editar publicaciones
import PostForm from '../components/PostForm';
// Funciones del servicio de API para gestionar publicaciones
import { createPost, deletePost, getPosts, updatePost } from '../services/api';

// Vista de Publicaciones: consume GET /posts y permite crear, editar y eliminar con retroalimentación clara
export default function Posts() {
    // Lista de publicaciones mostradas en pantalla
    const [posts, setPosts] = useState([]);
    // Indica si está cargando el listado inicial
    const [loading, setLoading] = useState(true);
    // Indica si se está enviando o eliminando una publicación
    const [isSubmitting, setIsSubmitting] = useState(false);
    // Almacena la publicación que se está editando actualmente (o null si se está creando)
    const [editingPost, setEditingPost] = useState(null);
    // Mensaje claro para retroalimentar al usuario (creado, editado, eliminado, sin datos o error)
    const [feedback, setFeedback] = useState(null);

    // Carga las publicaciones al montar el componente
    useEffect(() => {
        let isMounted = true;

        async function loadPosts() {
            try {
                setLoading(true);
                const data = await getPosts();

                if (isMounted) {
                    // Tomamos los primeros 20 posts para mantener una vista limpia y ágil
                    setPosts(data.slice(0, 20));
                }
            } catch (err) {
                if (isMounted) {
                    setFeedback({
                        type: 'error',
                        text: err.message || 'No hay datos disponibles ni se pudieron cargar las publicaciones.',
                    });
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadPosts();

        return () => {
            isMounted = false;
        };
    }, []);

    // Crea una nueva publicación o guarda los cambios de una publicación existente
    async function handleSavePost(formData) {
        try {
            setIsSubmitting(true);

            if (editingPost) {
                // Modo edición: llama a PUT /posts/:id
                const updated = await updatePost(editingPost.id, {
                    ...editingPost,
                    ...formData,
                });

                // Actualiza el estado local manteniendo el id original de la publicación
                setPosts((prevPosts) =>
                    prevPosts.map((post) =>
                        post.id === editingPost.id
                            ? { ...post, ...updated, id: editingPost.id }
                            : post
                    )
                );

                setEditingPost(null);
                setFeedback({
                    type: 'success',
                    text: 'La publicación se editó correctamente.',
                });
            } else {
                // Modo creación: llama a POST /posts
                const created = await createPost(formData);

                // JSONPlaceholder siempre devuelve id: 101 en POST; generamos un id único local si ya existe
                const uniqueId = posts.some((p) => p.id === created.id)
                    ? Date.now()
                    : created.id || Date.now();

                const newPost = {
                    ...formData,
                    id: uniqueId,
                };

                // Agrega la nueva publicación al inicio de la lista
                setPosts((prevPosts) => [newPost, ...prevPosts]);
                setFeedback({
                    type: 'success',
                    text: 'La publicación se creó correctamente.',
                });
            }
        } catch (err) {
            setFeedback({
                type: 'error',
                text: err.message || 'Ocurrió un error al guardar la publicación.',
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    // Elimina una publicación por su id
    async function handleDeletePost(postId) {
        try {
            setIsSubmitting(true);
            await deletePost(postId);

            // Quita la publicación eliminada del estado local
            setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));

            // Si se estaba editando justamente esa publicación, limpia el modo edición
            if (editingPost?.id === postId) {
                setEditingPost(null);
            }

            setFeedback({
                type: 'success',
                text: 'La publicación se eliminó correctamente.',
            });
        } catch (err) {
            setFeedback({
                type: 'error',
                text: err.message || 'Ocurrió un error al eliminar la publicación.',
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section className="page posts-page">
            <h1>Publicaciones</h1>

            {/* Mensaje claro para crear, editar, eliminar o errores */}
            {feedback && (
                <div
                    className={`status-message ${feedback.type === 'error' ? 'status-error' : 'status-success'
                        }`}
                    role="status"
                >
                    {feedback.text}
                </div>
            )}

            {/* Formulario reutilizable para crear o editar (valida campos vacíos) */}
            <PostForm
                initialPost={editingPost}
                onSubmitPost={handleSavePost}
                onCancelEdit={() => setEditingPost(null)}
                isSubmitting={isSubmitting}
            />

            {/* Estado de carga inicial */}
            {loading && <p className="status-message">Cargando publicaciones...</p>}

            {/* Mensaje claro cuando no hay datos disponibles */}
            {!loading && posts.length === 0 && (
                <p className="status-message">
                    No hay datos disponibles: no se encontraron publicaciones para mostrar.
                </p>
            )}

            {/* Listado de publicaciones */}
            {!loading && posts.length > 0 && (
                <div className="posts-list">
                    {posts.map((post) => (
                        <article key={post.id} className="card post-card">
                            <div className="post-meta">
                                <span>Publicación #{post.id}</span>
                                <span>Usuario ID: {post.userId}</span>
                            </div>
                            <h2>{post.title}</h2>
                            <p>{post.body}</p>

                            <div className="post-actions">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setEditingPost(post);
                                        setFeedback(null);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    disabled={isSubmitting}
                                >
                                    Editar
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={() => handleDeletePost(post.id)}
                                    disabled={isSubmitting}
                                >
                                    Eliminar
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}