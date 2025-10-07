import { Link } from "react-router-dom";
import "./Navbar.css"; // Optional if you want separate styling

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="navbar-logo">My Blog</h1>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/posts">Posts</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
