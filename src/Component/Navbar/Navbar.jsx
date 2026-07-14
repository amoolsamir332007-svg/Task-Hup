import { NavLink, Link, useNavigate } from "react-router-dom";
import {useAuth} from '../../hooks/useAuth';
import { useTheme } from "../../Context/ThemeContext";
import "./Navbar.css";
const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth(); 
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
       

        <div className="navbar-links">
           <button onClick={toggleTheme} className="btn-nav">
            {theme === 'light' ? '🌙' : '☀️'}
            </button>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            الرئيسية
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            لوحة التحكم
          </NavLink>
                   </div>
        <Link to="/" className="navbar-logo" >
          Task<span>Hub</span>
        </Link>
        <div className="navbar-actions">
          {user ? (
            <div className="user-profile">
              <span className="user-name">
                مرحباً، {user.email.split("@")[0]}
              </span>
              <button onClick={handleLogout} className="btn-logout">
                تسجيل الخروج
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-login">
              تسجيل الدخول
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
