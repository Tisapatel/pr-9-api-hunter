import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ADMIN_PIN = "7860";

function AdminLogin() {
  const [pin, setPin] = useState("");
  const navigate = useNavigate();

  const login = () => {
    if (pin === ADMIN_PIN) {
      localStorage.setItem("admin", "true");
      navigate("/admin/dashboard");
    } else {
      alert("Wrong PIN");
    }
  };

  return (
    <div className="container mt-5">
      <h3>Admin Login</h3>
      <input
        type="password"
        className="form-control mb-3"
        placeholder="Enter Admin PIN"
        onChange={(e) => setPin(e.target.value)}
      />
      <button className="btn btn-dark" onClick={login}>Login</button>
    </div>
  );
}

export default AdminLogin;
