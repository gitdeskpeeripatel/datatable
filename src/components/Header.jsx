import React from 'react';
import { NavLink } from 'react-router';

function Header({ setIsAuth, navigate, handleSearch }) {

  const handleLogout = () => {
    setIsAuth(false);
    localStorage.removeItem('isAuth');
    alert("Logout Successful!");
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg header-glass">
      <div className="container">

        {/* Brand */}
        <NavLink className="navbar-brand text-white" to="/">
          Employee Management
        </NavLink>

        {/* Mobile Toggle */}
        <button 
          className="navbar-toggler text-light" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Items + Search + Logout */}
        <div className="collapse navbar-collapse" id="navbarNav">

          {/* Left Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink className="nav-link nav-glass-link" to="/">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link nav-glass-link" to="/about">
                Employees
              </NavLink>
            </li>

          </ul>

          {/* Search */}
          <form className="d-flex me-3 search-wrapper">
            <input
              className="form-control search-input"
              type="search"
              placeholder="Search Employee..."
              onChange={handleSearch}
            />
          </form>

          {/* Logout */}
          <button onClick={handleLogout} className="btn logout-btn">
            Logout
          </button>

        </div>
      </div>

      <style jsx>{`
        /* NAVBAR GLASS EFFECT */
        .header-glass {
          backdrop-filter: blur(12px);
          background: #bd9fd6;
          border-bottom: 1px solid rgba(163, 207, 255, 0.1); 
          padding: 12px 0;
        }

        /* BRAND */
        .brand-glow {
          font-weight: 700;
          font-size: 24px;
          color: #a3cfff; /* soft blue */
          text-shadow: 0 0 6px #a3cfff;
          transition: 0.3s ease;
        }
        .brand-glow:hover {
          text-shadow: 0 0 12px #a3cfff;
        }

        /* NAV LINKS */
        .nav-glass-link {
          color: rgba(255,255,255,0.85);
          margin: 0 8px;
          font-size: 16px;
          transition: 0.3s ease;
        }
        .nav-glass-link:hover {
          color: #000000;
          text-shadow: 0 0 6px #a3cfff;
        }

        /* SEARCH BAR */
        .search-wrapper {
          width: 280px;
        }
        .search-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(163,207,255,0.4);
          color: #000000;
          border-radius: 6px;
          padding-left: 12px;
          transition: 0.3s ease;
        }
        .search-input::placeholder {
          color: rgba(0, 0, 0, 0.6);
        }
        .search-input:focus {
          background: rgba(255,255,255,0.08); /* subtle glass effect */
          border-color: #a3cfff;
          box-shadow: 0 0 6px #a3cfff;
          color: #000000; /* keep text soft white */
        }

        /* LOGOUT BUTTON */
        .logout-btn {
          background: rgba(255, 255, 255, 0.15); /* soft glass */
          color: #000000;
          border: 1px solid rgba(163,207,255,0.3);
          padding: 7px 16px;
          border-radius: 6px;
          font-weight: 600;
          transition: 0.3s;
        }
        .logout-btn:hover {
          background: rgba(163,207,255,0.3);
          box-shadow: 0 0 8px #a3cfff;
        }
      `}</style>
    </nav>
  );
}

export default Header;
