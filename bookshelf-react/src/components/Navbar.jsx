import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/">
          BookShelf
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">

          <div className="navbar-nav me-auto">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/books">Book Catalogue</Link>
            <Link className="nav-link" to="/books">Book Categories</Link>
            <Link className="nav-link" to="/authors">Authors</Link>
            <Link className="nav-link" to="/categories">Categories</Link>
            <Link className="nav-link" to="/books/create">Add Book</Link>
          </div>

          <form className="d-flex align-items-center gap-2 navbar-search">

            <input
              className="form-control search-input"
              type="search"
              placeholder="Search Books"
            />

            <select className="form-select search-dropdown">
              <option value="title">By Title</option>
              <option value="author">By Author</option>
            </select>

            <button className="btn btn-light" type="button">
              Search
            </button>

          </form>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;