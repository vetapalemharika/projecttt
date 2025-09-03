import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Customers</Link>
      <Link to="/customers/new">Add Customer</Link>
    </nav>
  );
}

export default Navbar;
