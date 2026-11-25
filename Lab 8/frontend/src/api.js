const BASE_URL = 'http://localhost:3000';

async function handleResponse(response) {
  if (!response.ok) {
    let message = `Request failed: ${response.status}`;
    try {
      const body = await response.json();
      if (body && body.error) {
        message = body.error;
      }
    } catch (err) {
      // Ignore JSON parse errors; use default message.
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function getPosts() {
  const response = await fetch(`${BASE_URL}/posts`);
  return handleResponse(response);
}

export async function getPostById(id) {
  const response = await fetch(`${BASE_URL}/posts/${id}`);
  return handleResponse(response);
}

export async function createPost({ title, content }) {
  const response = await fetch(`${BASE_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  });
  return handleResponse(response);
}

export async function updatePost(id, { title, content }) {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  });
  return handleResponse(response);
}

export async function deletePost(id) {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}

export async function getComments(postId) {
  const response = await fetch(`${BASE_URL}/posts/${postId}/comments`);
  return handleResponse(response);
}

export async function addComment(postId, { content, author }) {
  const response = await fetch(`${BASE_URL}/posts/${postId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, author }),
  });
  return handleResponse(response);
}
