import { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import MultiSelectInput from "./MultiSelectInput";
import {
  getAuthors,
  getCategories,
  getPublishers,
  uploadCover
} from '../services/bookService';

function BookForm({ initialBook, onSubmit }) {

  const [book, setBook] = useState({
    title: initialBook?.title || '',
    authors: initialBook?.authors || [],
    categories: initialBook?.categories || [],
    publisher: initialBook?.publisher || '',
    publishDate: initialBook?.publishDate?.slice(0, 10) || '',
    isbn: initialBook?.isbn || '',
    numPages: initialBook?.numPages || '',
    description: initialBook?.description || '',
    coverImage: initialBook?.coverImage || null
  });

  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [publishers, setPublishers] = useState([]);

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(
    initialBook?.coverImage
      ? `http://localhost:3000${initialBook.coverImage}`
      : null
  )

  useEffect(() => {
    loadOptions();
  }, []);

  useEffect(() => {
    if (!coverFile) {
      return;
    }

    const previewUrl = URL.createObjectURL(coverFile);
    setCoverPreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [coverFile]);

  async function loadOptions() {
    try {
      setAuthors(await getAuthors());
      setCategories(await getCategories());
      setPublishers(await getPublishers());
    } catch(error) {
      setError(error.message);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setBook(previous => ({
      ...previous,
      [name]: value
    }));
  }

  function handleCoverChange(event) {
    const file = event.target.files[0];

    if (file) {
      setCoverFile(file);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (book.authors.length === 0) {
      setError('Please add at least on author.');
      return;
    }

    if (book.categories.length === 0) {
      setError('Please add at least one category.');
      return;
    }

    try {
      setIsSubmitting(true);

      let coverImage = book.coverImage;

      if (coverFile) {
        coverImage = await uploadCover(coverFile);
      }

      await onSubmit({
        ...book,
        authors: book.authors.map(author => ({
          name: author.name
        })),
        categories: book.categories.map(category => ({
          name: category.name
        })),
        numPages: Number(book.numPages),
        coverImage: coverImage
      });

    } catch (error) {
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container mt-4 mb-5">

      <h2 className="mb-4">
        {initialBook ? 'Edit Book' : 'Create Book'}
      </h2>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        { /* Title */ }
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            name="title"
            value={book.title}
            onChange={handleChange}
            required
          />
        </div>

        { /* Authors */ }
        <MultiSelectInput
          label="Authors"
          options={authors}
          selected={book.authors}
          listId="authors-list"
          onChange={selected =>
            setBook(previous => ({
              ...previous,
              authors: selected
            }))
          }
        />

        { /*Categories*/ }
        <MultiSelectInput
          label="Categories"
          options={categories}
          selected={book.categories}
          listId="categories-list"
          onChange={selected =>
            setBook(previous => ({
              ...previous,
              categories: selected
            }))
          }
        />

        { /*Publisher */ }
        <div className="mb-3">
          <label className="form-label">Publisher</label>

          <input
            type="text"
            className="form-control"
            name="publisher"
            list="publishers-list"
            value={book.publisher}
            onChange={handleChange}
            required
          />

          <datalist id="publishers-list">
            {publishers.map(publisher => (
              <option
                key={publisher.id}
                value={publisher.name}
              />
            ))}
          </datalist>

        </div>

        {/* Publication Date */}
        <div className="mb-3">
          <label className="form-label">
            Publication Date
          </label>

          <input
            type="date"
            className="form-control"
            name="publishDate"
            value={book.publishDate}
            onChange={handleChange}
            required
          />
        </div>

        { /* ISBN */}
        <div className="mb-3">
          <label className="form-label">ISBN</label>

          <input
            type="text"
            className="form-control"
            name="isbn"
            value={book.isbn}
            onChange={handleChange}
            pattern="[0-9]{9}[0-9Xx]|[0-9]{13}"
          />
        </div>

        { /* Number of Pages */}
        <div className="mb-3">
          <label className="form-label">
            Number of Pages
          </label>

          <input
            type="number"
            className="form-control"
            name="numPages"
            value={book.numPages}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        { /* Description */ }
        <div className="mb-3">
          <label className="form-label">
            Description
          </label>

          <textarea
            className="form-control"
            name="description"
            rows="5"
            value={book.description}
            onChange={handleChange}
            required
          />
        </div>

        { /* Cover Image */ }
        <div className="mb-3">
          <label className="form-label">
            Cover Image
          </label>

          <input
            type="file"
            className="form-control"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleCoverChange}
          />

          {coverPreview && (
            <div className="mt-3">
              <img
                src={coverPreview}
                alt="Book cover preview"
                className="img-thumbnail"
                style={{
                  maxWidth: '200px',
                  maxHeight: '300px',
                  objectFit: 'contain'
                }}
              />
            </div>
          )}

        </div>

        { /* Buttons */ }
        <div className="d-flex justify-content-end gap-2">
          
          <Link to="/books" className="btn btn-secondary">
            Cancel
          </Link>

          <button
            type="submit"
            className="btn btn-dark"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Save Book'}
          </button>

        </div>

      </form>

    </div>
  )
}

export default BookForm;