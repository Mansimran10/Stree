import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineShoppingCart } from "react-icons/ai";

function Nav() {
  const navigate = useNavigate(); // ✅ add this
  const token = localStorage.getItem("token");

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/"); // redirect to login after logout
  }

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: "white" }}
    >
      <div className="container-fluid">
        <Link
          className="navbar-brand"
          to="#"
          style={{ color: "#FF78AC", fontSize: "30px" }}
        >
          <b>स्त्री</b>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="/home">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/clothes">
                Clothes
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/jewelery">
                Accessories
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/shoes">
                Shoes
              </Link>
            </li>
          </ul>

          <div style={{ display: "flex", gap: "10px" }}>
            <Link className="nav-link" to="/cart" style={{ fontSize: "25px" }}>
              <AiOutlineShoppingCart />
            </Link>

            {token ? (
              <button className="btn btn-link nav-link" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <>
                <button
                  className="btn btn-link nav-link"
                  onClick={() => navigate("/")}
                >
                  Login
                </button>
                <button
                  className="btn btn-link nav-link"
                  onClick={() => navigate("/signup")}
                >
                  Signup
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
