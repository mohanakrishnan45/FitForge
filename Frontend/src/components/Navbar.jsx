import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">FitForge</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/bmi">BMI</Link>
        <Link to="/calories">FitForgr&AI</Link>
      </div>
    </nav>
  );
}

export default Navbar;