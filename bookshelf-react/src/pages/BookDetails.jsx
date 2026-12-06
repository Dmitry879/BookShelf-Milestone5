import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getBookById, deleteBook } from '../services/bookService';

function BookDetails() {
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
    } catch(error) {
      setError(error.message);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${book.title}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await deleteBook(id);

      if (!response.ok) {
        throw new Error('Failed to delete book.');
      }

      navigate('/books');
    } catch (error) {
      alert(error.message);
    }
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  if (!book) {
    return <div className="container mt-4">Loading...</div>
  }

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-end gap-2 mb-4">

        <Link
          to={`/books/${book.id}/edit`}
          className="btn btn-dark"
        >
          Edit
        </Link>

        <button
          type="button"
          className="btn btn-danger"
          onClick={handleDelete}
        >
          Delete
        </button>

      </div>

      <div className="row g-4">

        <div className="col-12 col-md-4 col-lg-3">
          {book.coverImage ? (
            <img
              src={`http://localhost:3000${book.coverImage}`}
              alt={book.title}
              className="img-fluid"
            />
          ) : (
            <div className="no-cover">
              No Cover Available
            </div>
          )}
        </div>

        <div className="col-12 col-md-8 col-lg-9">

          <h2>{book.title}</h2>

          <p className="fs-5">
            by {book.authors?.map(author => author.name).join(', ')}
          </p>

          <p>
            <strong>Categories: </strong>
            {book.categories?.map(category => category.name).join(', ')}
          </p>

          <p>
            <strong>Publisher: </strong>
            {book.publisher}
          </p>

          <p>
            <strong>Publish Date: </strong>
            {new Date(book.publishDate).toLocaleDateString('en-US', {
              timeZone: 'UTC'
            })}
          </p>

          <p>
            <strong>ISBN: </strong>
            {book.isbn}
          </p>

          <p>
            <strong>Number of Pages: </strong>
            {book.numPages}
          </p>

        </div>

      </div>

      <div className="mt-4">
        <h4>Description</h4>
        <p>{book.description}</p>
      </div>

      <Link to="/books" className="btn btn-secondary mt-3">
          Back to Catalogue
      </Link>

    </div>
  )
}

export default BookDetails;