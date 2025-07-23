import React from "react";
import './navbar.css';
import { Link } from "react-router-dom";
import logo from './logo.png';

export default function Navbar({ handlesetsearch, handlesetcategoryvalue, handleclearfilter }) {
  return (
    <>
      {/* Top Navigation Bar */}
      <div className="navbar justify-content-evenly position-sticky top-0 d-flex">
        
        {/* Logo and Title */}
        <div className="d-flex align-items-center">
          <img src={logo} alt="logo" className="px-4" />
          <Link
            onClick={handleclearfilter}
            to='/'
            style={{
              textDecoration: "none",
              color: "white",
              fontFamily: "Lucida handwriting,Time New Roman"
            }}
          >
            <h3 className="navbarHeading">Hamari Dukan</h3>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="d-flex align-items-center border-bottom border-light">
          <input
            onChange={handlesetsearch}
            className="mx-3 bg-transparent border-0 search"
            id="search"
            placeholder="Search items"
          />
          <h4><i className="bi bi-search"></i></h4>
        </div>

        {/* Cart, Login, Signup */}
        <div className="d-flex align-items-center gap-3">
          <Link to="/checkout/info" style={{ textDecoration: "none", color: "white" }}>
            <h1><i className="bi bi-cart3"></i></h1>
          </Link>

          {/* 👇 Login Link */}
          <Link to="/login" className="auth-link login-button">Login</Link>

          {/* 👇 Signup Link */}
          <Link to="/signup" className="auth-link signup-button">Signup</Link>
        </div>
      </div>

      {/* Category Navigation Bar */}
      <nav className="navbar navbar-expand-lg bg-body-tertiary d-flex justify-content-eve">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarTogglerDemo01"
            aria-controls="navbarTogglerDemo01"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
            <ul
              className="navbar-nav me-auto mb-2 mb-lg-0 justify-content-evenly"
              style={{ paddingLeft: '1rem', paddingRight: '1rem', width: "100%" }}
            >
              {["Women's clothing", "Men's clothing", "Jewelery", "Electronics"].map((category, index) => (
                <li className="nav-item" key={index}>
                  <div
                    className="nav-link fs-5 p-1 px-5 smnvit"
                    onClick={handlesetcategoryvalue}
                  >
                    {category}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
