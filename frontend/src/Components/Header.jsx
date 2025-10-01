import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate()
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login")
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo / App Name */}
        <h1 className="header-logo">
          <Link to="/tasks" className="header-logo-link">
            Task Management System
          </Link>
        </h1>

        {/* Navigation */}
        <nav className="header-nav">
          {user &&
            <>
              <Link to="/tasks" className="nav-link">
                Tasks
              </Link>
              {user.user.isAdmin &&
                <>
                  <Link to="/users" className="nav-link">
                    Users
                  </Link>
                  <Link to="/tasks/new" className="nav-link">
                    New Task
                  </Link>
                  <Link to="/create-user" className="nav-link">
                    Create User
                  </Link>
                </>
              }
            </>
          }

          {user ? (
            <button
              onClick={handleLogout}
              className="logout-btn"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="login-btn">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;