import { Link, useLocation } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const location = useLocation();

  return (
    <header className="story-header">
      <div className="container header-content">
        <Link to="/" className="logo-box">
          <span className="logo-text">TEAM_STORY</span>
        </Link>
        <nav className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
          >
            [ Home ]
          </Link>
          <Link 
            to="/members" 
            className={`nav-link ${location.pathname === "/members" ? "active" : ""}`}
          >
            [ Directory ]
          </Link>
          <Link 
            to="/add" 
            className="add-btn-story"
          >
            + New Page
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
