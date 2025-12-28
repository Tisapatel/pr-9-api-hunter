// import React, { useEffect, useState } from "react";
// import { NavLink } from "react-router-dom";
// import "./Navbar.css";


// const messages = [
//   "📚 Welcome to Smart Library – Read, Borrow & Explore",
//   "✨ Discover New Books Every Week",
//   "🔐 Secure Login for Users & Admins"
// ];

// function Navbar() {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % messages.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <>
//       {/* Top Sliding Bar */}
//       <div className="top-bar">
//         <span>{messages[index]}</span>
//       </div>

//       {/*  Navbar */}
//       <nav className="main-nav">
//         <div className="logo">
//           📖 <span>My Lib</span>
//         </div>

//         <ul className="nav-links">
//           <li><NavLink to="/">Home</NavLink></li>
//           <li><NavLink to="/books">Books</NavLink></li>
//           <li><NavLink to="/borrowed">Borrowed</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//         </ul>

//         <div className="nav-actions">
//           <NavLink to="/login" className="login-btn">Log In</NavLink>
//           <NavLink to="/signup" className="start-btn">Get Started</NavLink>
//         </div>
//       </nav>
//     </>
//   );
// }

// export default Navbar;

import { Link } from "react-router-dom";
// import "../../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">MyLibrary</span>
      <Link className="nav-link text-white" to="/browse">Browse</Link>
    </nav>
  );
}

export default Navbar;
