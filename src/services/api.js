// URL base de la API pública JSONPlaceholder
const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Obtiene la lista completa de usuarios (GET /users)
export async function getUsers() {
    const response = await fetch(`${BASE_URL}/users`);

    // Verifica si la respuesta HTTP fue correcta
    if (!response.ok) {
        throw new Error('No se pudieron cargar los usuarios desde la API.');
    }

    return response.json();
}

// Obtiene la lista completa de publicaciones (GET /posts)
export async function getPosts() {
    const response = await fetch(`${BASE_URL}/posts`);

    if (!response.ok) {
        throw new Error('No se pudieron cargar las publicaciones desde la API.');
    }

    return response.json();
}

// Crea una nueva publicación (POST /posts)
export async function createPost(postData) {
    const response = await fetch(`${BASE_URL}/posts`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify(postData),
    });

    if (!response.ok) {
        throw new Error('No se pudo crear la publicación.');
    }

    return response.json();
}

// Actualiza una publicación existente por su id (PUT /posts/:id)
export async function updatePost(id, postData) {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify(postData),
    });

    if (!response.ok) {
        throw new Error('No se pudo actualizar la publicación.');
    }

    return response.json();
}

// Elimina una publicación por su id (DELETE /posts/:id)
export async function deletePost(id) {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('No se pudo eliminar la publicación.');
    }

    return true;
}