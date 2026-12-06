import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import BookForm from '../components/BookForm';
import { getBookById, updateBook } from '../services/bookService';

function UpdateBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBook();
  }, [id]);

  async function loadBook() {
    try {
      const data = await getBookById(id);
      setBook(data[0]);
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleUpdate(updatedBook) {
    await updateBook(id, updatedBook);
    navigate(`/books/${id}`);
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">
          {error}
        </div>
      </div>
    );
  }

  if (!book) {
    return <div className="container mt-4">Loading...</div>
  }

  return (
    <BookForm
      initialBook={book}
      onSubmit={handleUpdate}
    />
  );
}

export default UpdateBook;