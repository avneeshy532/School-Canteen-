import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
      <div className="container d-flex justify-content-between align-items-center">

        {/* Brand (Left) */}
        <NavLink
          className="navbar-brand fw-bold text-primary"
          to="/"
        >
          School Canteen
        </NavLink>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#canteenNavbar"
          aria-controls="canteenNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Centered Links */}
        <div
          className="collapse navbar-collapse justify-content-center"
          id="canteenNavbar"
        >
          <ul className="navbar-nav gap-3">

            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link fw-medium ${isActive ? "text-primary border-bottom border-2 border-primary" : "text-dark"}`
                }
              >
                Snacks
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/students"
                className={({ isActive }) =>
                  `nav-link fw-medium ${isActive ? "text-primary border-bottom border-2 border-primary" : "text-dark"}`
                }
              >
                Students
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/create-student"
                className={({ isActive }) =>
                  `nav-link fw-medium ${isActive ? "text-primary border-bottom border-2 border-primary" : "text-dark"}`
                }
              >
                Create Student
              </NavLink>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}




