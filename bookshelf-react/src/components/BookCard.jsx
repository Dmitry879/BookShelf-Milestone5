import { Link } from 'react-router-dom';
import './BookCard.css';

function BookCard({ book }) {
  console.log(book.title, book.coverImage);
  return (
    <Link
      to={`/books/${book.id}`}
      className="text-decoration-none text-reset"
    >
      <div className="card h-100 book-card">

        {book.coverImage ? (
          <img
            src={`http://localhost:3000${book.coverImage}`}
            alt={book.title}
            className="card-img-top"
          />
        ) : (
          <div className="no-cover">
            No Cover Available
          </div>
        )}

        <div className="card-body">
          <h6 className="card-title">{book.title}</h6>

          <p className="card-text text-muted">
            {Array.isArray(book.authors)
              ? book.authors.map(author => author.name).join(', ')
              : book.authors}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default BookCard;