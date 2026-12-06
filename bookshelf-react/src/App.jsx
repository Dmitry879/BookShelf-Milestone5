import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar";
import BookCatalogue from "./pages/BookCatalogue";
import BookDetails from "./pages/BookDetails";
import CreateBook from "./pages/CreateBook";
import UpdateBook from "./pages/UpdateBook";

function App() {
  
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<div />} />
        <Route path="/books" element={<BookCatalogue />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/books/create" element={<CreateBook />} />
        <Route path="/books/:id/edit" element={<UpdateBook />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
