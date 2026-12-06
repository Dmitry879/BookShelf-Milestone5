const API_URL = 'http://localhost:3000';

export async function getBooks() {
  const response = await fetch(`${API_URL}/books`);

  if (!response.ok) {
    throw new Error(`Failed to retrieve books: ${response.status}`);
  }

  return response.json();
}

export async function getBookById(id) {
  const response = await fetch(`${API_URL}/books/${id}`);

  if (!response.ok) {
    throw new Error('Failed to retrieve book');
  }

  return response.json();
}

export async function createBook(book) {
  const response = await fetch(`${API_URL}/books`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(book)
  });

  const data = await response.json();

  if(!response.ok) {
    throw new Error(data.message || 'Failed to create book');
  }

  return data;
}

export async function updateBook(id, book) {
  const response = await fetch(`${API_URL}/books/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(book)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to update book');
  }

  return data;
}

export async function deleteBook(id) {
  const response = await fetch(`${API_URL}/books/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Error('Failed to delete book');
  }

  return response;
}

export async function getAuthors() {
  const response = await fetch(`${API_URL}/authors`);

  if (!response.ok) {
    throw new Error('Failed to retrieve authors');
  }

  return response.json();
}

export async function getCategories() {
  const response = await fetch(`${API_URL}/categories`)

  if (!response.ok) {
    throw new Error('Failed to retrieve categories');
  }

  return response.json();
}

export async function getPublishers() {
  const response = await fetch(`${API_URL}/publishers`);

  if (!response.ok) {
    throw new Error('Failed to retrieve publishers');
  }

  return response.json();
}

export async function uploadCover(file) {
  const formData = new FormData();

  formData.append('cover', file);

  const response = await fetch(`${API_URL}/books/upload`, {
    method: 'POST',
    body: formData
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to upload cover.');
  }

  return data.coverImage;
}