import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div>Election Monitor</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/citizen">Citizen</Link>
        <Link to="/observer">Observer</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/analyst">Analyst</Link>
      </div>
    </nav>
  );
}
