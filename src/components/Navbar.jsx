import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand bg-dark navbar-dark shadow-sm fixed-top">
      <div className="container-fluid d-flex justify-content-between align-items-center px-3">
        <Link className="navbar-brand fw-bold fs-5" to="/">
          AccountPro
        </Link>

        <div className="d-flex align-items-center">
          <Link
            className={`btn btn-sm mx-1 ${
              location.pathname === "/login"
                ? "btn-light text-dark"
                : "btn-outline-light"
            }`}
            to="/login"
          >
            Login
          </Link>
          <Link
            className={`btn btn-sm mx-1 ${
              location.pathname === "/register"
                ? "btn-light text-dark"
                : "btn-outline-light"
            }`}
            to="/register"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

