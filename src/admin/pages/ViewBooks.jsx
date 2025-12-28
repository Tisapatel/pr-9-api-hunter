import { useEffect, useState } from "react";
import { fetchBooks, deleteBook } from "../../services/bookService";
import BookTable from "../components/BookTable";

function ViewBooks() {
  const [books, setBooks] = useState([]);

  const loadBooks = async () => {
    const res = await fetchBooks();
    setBooks(res.data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return <BookTable books={books} onDelete={deleteBook} refresh={loadBooks} />;
}

export default ViewBooks;
