import AdminNavbar from "./components/AdminNavbar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <>
      <AdminNavbar />
      <div className="container mt-4">
        <Outlet />
      </div>
    </>
  );
}

export default AdminLayout;
