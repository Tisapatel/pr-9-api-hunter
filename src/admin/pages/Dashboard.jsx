import { useEffect, useState } from "react";
import { fetchBooks } from "../../services/bookService";

function Dashboard() {
  const [totalBooks, setTotalBooks] = useState(0);

  useEffect(() => {
    fetchBooks()
      .then((res) => setTotalBooks(res.data.length))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row">
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5>Total Books</h5>
              <h2>{totalBooks}</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
