import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm"
import { createBook } from "../services/bookService";

function CreateBook() {
  const navigate = useNavigate();

  async function handleCreate(book) {
    await createBook(book);
    navigate('/books');
  }

  return (
    <BookForm onSubmit={handleCreate} />
  );
}

export default CreateBook;