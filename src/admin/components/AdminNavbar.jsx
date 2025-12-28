import { Link } from "react-router-dom";

function AdminNavbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">Admin Panel</span>
      <div>
        <Link className="nav-link d-inline text-white" to="/admin/dashboard">Dashboard</Link>
        <Link className="nav-link d-inline text-white" to="/admin/add-book">Add Book</Link>
        <Link className="nav-link d-inline text-white" to="/admin/view-books">View Books</Link>
      </div>
    </nav>
  );
}

export default AdminNavbar;
