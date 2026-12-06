import { useState, useEffect } from 'react';
import { getBooks } from '../services/bookService';
import BookCard from '../components/BookCard';

function BookCatalogue() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    try {
      const data = await getBooks();

      console.log("Received data:", data);
      console.log("Is array:", Array.isArray(data));

      setBooks(data);
    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  }

  return (
    <div className="container mt-4">
      <h2>Book Catalogue</h2>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="row g-4 mt-3">
        {books.map(book => (
          <div
            className="col-6 col-md-4 col-lg-3 col-xl-2"
            key={book.id}
          >
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default BookCatalogue;