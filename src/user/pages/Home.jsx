import { useEffect, useState } from "react";
import { fetchBooks } from "../../services/bookService";
import BookCard from "../components/BookCard";

function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks().then(res => setBooks(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h3 className="text-white">Library Collection</h3>
      <div className="row">
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Home;
