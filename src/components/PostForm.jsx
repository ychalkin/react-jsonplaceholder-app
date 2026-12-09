// Hooks de React para manejar los campos del formulario y sincronizarlos al editar
import { useEffect, useState } from 'react';

// Componente reutilizable para crear o editar una publicación
// - initialPost: objeto con { title, body, userId } cuando se edita, o null cuando se crea
// - onSubmitPost: función que recibe los datos validados y envía la petición
// - onCancelEdit: función opcional para salir del modo edición
// - isSubmitting: indica si se está procesando el envío
export default function PostForm({
    initialPost = null,
    onSubmitPost,
    onCancelEdit = null,
    isSubmitting = false,
}) {
    // Estados controlados para el título, contenido y usuario asignado
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [userId, setUserId] = useState(1);
    // Estado para mostrar un mensaje si el formulario tiene campos vacíos
    const [validationError, setValidationError] = useState('');

    // Sincroniza los campos si el usuario selecciona una publicación para editar
    useEffect(() => {
        if (initialPost) {
            setTitle(initialPost.title || '');
            setBody(initialPost.body || '');
            setUserId(initialPost.userId || 1);
            setValidationError('');
        } else {
            setTitle('');
            setBody('');
            setUserId(1);
            setValidationError('');
        }
    }, [initialPost]);

    // Maneja el envío del formulario y valida que no haya campos vacíos
    function handleSubmit(event) {
        event.preventDefault();

        const cleanTitle = title.trim();
        const cleanBody = body.trim();
        const numericUserId = Number(userId);

        // Bloquea el envío si falta título, contenido o un usuario válido
        if (!cleanTitle || !cleanBody || !numericUserId) {
            setValidationError(
                'Por favor completa todos los campos: el título y el contenido no pueden estar vacíos.'
            );
            return;
        }

        setValidationError('');

        onSubmitPost({
            title: cleanTitle,
            body: cleanBody,
            userId: numericUserId,
        });

        // Si estaba creando una publicación nueva, limpia los campos tras enviar
        if (!initialPost) {
            setTitle('');
            setBody('');
        }
    }

    return (
        <form className="post-form card" onSubmit={handleSubmit} noValidate>
            <h2>{initialPost ? 'Editar publicación' : 'Crear nueva publicación'}</h2>

            {/* Mensaje de validación cuando se intenta enviar con campos vacíos */}
            {validationError && (
                <p className="status-message status-error" role="alert">
                    {validationError}
                </p>
            )}

            <div className="form-group">
                <label htmlFor="post-title">Título</label>
                <input
                    id="post-title"
                    type="text"
                    placeholder="Escribe un título..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    disabled={isSubmitting}
                />
            </div>

            <div className="form-group">
                <label htmlFor="post-body">Contenido</label>
                <textarea
                    id="post-body"
                    rows="4"
                    placeholder="Escribe el contenido de la publicación..."
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    disabled={isSubmitting}
                />
            </div>

            <div className="form-group">
                <label htmlFor="post-user">ID de Usuario (1 al 10)</label>
                <input
                    id="post-user"
                    type="number"
                    min="1"
                    max="10"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    disabled={isSubmitting}
                />
            </div>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    {isSubmitting
                        ? 'Guardando...'
                        : initialPost
                            ? 'Guardar cambios'
                            : 'Publicar'}
                </button>

                {/* Permite cancelar la edición y volver al modo crear */}
                {initialPost && onCancelEdit && (
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancelEdit}
                        disabled={isSubmitting}
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
}