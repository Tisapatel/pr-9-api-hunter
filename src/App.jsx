import { Routes, Route } from "react-router-dom";

import UserLayout from "./user/UserLayout";
import Home from "./user/pages/Home";
import Browse from "./user/pages/Browse";

import AdminLayout from "./admin/AdminLayout";
import AdminLogin from "./admin/pages/AdminLogin";
import Dashboard from "./admin/pages/Dashboard";
import AddBook from "./admin/pages/AddBook";
import ViewBooks from "./admin/pages/ViewBooks";

import AdminRoute from "./routes/AdminRoute";

function App() {
  return (
    <Routes>
      {/* USER */}
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path="browse" element={<Browse />} />
      </Route>

      {/* ADMIN */}
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="add-book" element={<AddBook />} />
        <Route path="view-books" element={<ViewBooks />} />
      </Route>
    </Routes>
  );
}

export default App;
