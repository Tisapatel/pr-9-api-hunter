import { useEffect, useState } from "react";
import { fetchBooks } from "../../services/bookService";
import BookCard from "../components/BookCard";

function Browse() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks()
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h3 className="text-white mb-3">Browse Books</h3>

      <div className="row">
        {books.length > 0 ? (
          books.map(book => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <p className="text-muted">No books available</p>
        )}
      </div>
    </div>
  );
}

export default Browse;
